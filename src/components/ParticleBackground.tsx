"use client";

import { useEffect, useRef } from "react";

const vertexShader = `
attribute vec3 position;
attribute vec4 random;
attribute vec3 color;
uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform float uTime;
uniform float uSpread;
uniform float uBaseSize;
uniform float uSizeRandomness;
varying vec4 vRandom;
varying vec3 vColor;
void main() {
  vRandom = random;
  vColor = color;
  vec3 pos = position * uSpread;
  pos.z *= 10.0;
  vec4 mPos = modelMatrix * vec4(pos, 1.0);
  float t = uTime;
  mPos.x += sin(t * random.z + 6.28 * random.w) * mix(0.1, 1.5, random.x);
  mPos.y += sin(t * random.y + 6.28 * random.x) * mix(0.1, 1.5, random.w);
  mPos.z += sin(t * random.w + 6.28 * random.y) * mix(0.1, 1.5, random.z);
  vec4 mvPos = viewMatrix * mPos;
  gl_PointSize = uSizeRandomness == 0.0 ? uBaseSize : (uBaseSize * (1.0 + uSizeRandomness * (random.x - 0.5))) / length(mvPos.xyz);
  gl_Position = projectionMatrix * mvPos;
}`;

const fragmentShader = `
precision highp float;
uniform float uTime;
varying vec4 vRandom;
varying vec3 vColor;
void main() {
  vec2 uv = gl_PointCoord.xy;
  float d = length(uv - vec2(0.5));
  if (d > 0.5) discard;
  gl_FragColor = vec4(vColor + 0.12 * sin(uv.yxx + uTime + vRandom.y * 6.28), 1.0);
}`;

const colors = ["#BAC8B1", "#7B9669", "#536D4C", "#E6E6E6"];

function hexToRgb(hex: string) {
  const value = Number.parseInt(hex.replace("#", ""), 16);
  return [(value >> 16 & 255) / 255, (value >> 8 & 255) / 255, (value & 255) / 255];
}

function identity(out: Float32Array) {
  out.set([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
}

function perspective(out: Float32Array, fov: number, aspect: number, near: number, far: number) {
  const f = 1 / Math.tan(fov / 2);
  out.fill(0);
  out[0] = f / aspect;
  out[5] = f;
  out[10] = (far + near) / (near - far);
  out[11] = -1;
  out[14] = 2 * far * near / (near - far);
}

function translate(out: Float32Array, x: number, y: number, z: number) {
  identity(out);
  out[12] = x;
  out[13] = y;
  out[14] = z;
}

function rotateX(out: Float32Array, angle: number) {
  const c = Math.cos(angle), s = Math.sin(angle);
  const m1 = out[4], m5 = out[5], m9 = out[9], m13 = out[13];
  out[4] = m1 * c + out[8] * s; out[5] = m5 * c + out[9] * s; out[8] = out[8] * c - m1 * s; out[9] = out[9] * c - m5 * s; out[13] = m13;
}

function rotateY(out: Float32Array, angle: number) {
  const c = Math.cos(angle), s = Math.sin(angle);
  const m0 = out[0], m1 = out[1], m2 = out[2], m3 = out[3];
  const m8 = out[8], m9 = out[9], m10 = out[10], m11 = out[11];
  out[0] = m0 * c - m8 * s; out[1] = m1 * c - m9 * s; out[2] = m2 * c - m10 * s; out[3] = m3 * c - m11 * s;
  out[8] = m0 * s + m8 * c; out[9] = m1 * s + m9 * c; out[10] = m2 * s + m10 * c; out[11] = m3 * s + m11 * c;
}

function rotateZ(out: Float32Array, angle: number) {
  const c = Math.cos(angle), s = Math.sin(angle);
  const m0 = out[0], m1 = out[1], m2 = out[2], m3 = out[3];
  const m4 = out[4], m5 = out[5], m6 = out[6], m7 = out[7];
  out[0] = m0 * c + m4 * s; out[1] = m1 * c + m5 * s; out[2] = m2 * c + m6 * s; out[3] = m3 * c + m7 * s;
  out[4] = m4 * c - m0 * s; out[5] = m5 * c - m1 * s; out[6] = m6 * c - m2 * s; out[7] = m7 * c - m3 * s;
}

export function ParticleBackground() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    container.appendChild(canvas);
    const gl = canvas.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: false });
    if (!gl) return () => canvas.remove();
    gl.clearColor(0, 0, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.disable(gl.DEPTH_TEST);

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
    };
    const vertex = compile(gl.VERTEX_SHADER, vertexShader);
    const fragment = compile(gl.FRAGMENT_SHADER, fragmentShader);
    if (!vertex || !fragment) return () => canvas.remove();
    const program = gl.createProgram();
    if (!program) return () => canvas.remove();
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return () => canvas.remove();
    gl.useProgram(program);

    const count = 180;
    const positions = new Float32Array(count * 3);
    const randoms = new Float32Array(count * 4);
    const particleColors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      let x = 0, y = 0, z = 0, length = 2;
      while (length > 1 || length === 0) {
        x = Math.random() * 2 - 1; y = Math.random() * 2 - 1; z = Math.random() * 2 - 1; length = x * x + y * y + z * z;
      }
      const radius = Math.cbrt(Math.random());
      positions.set([x * radius, y * radius, z * radius], i * 3);
      randoms.set([Math.random(), Math.random(), Math.random(), Math.random()], i * 4);
      particleColors.set(hexToRgb(colors[i % colors.length]), i * 3);
    }

    const buffer = (attribute: string, data: Float32Array, size: number) => {
      const location = gl.getAttribLocation(program, attribute);
      const item = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, item);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location, size, gl.FLOAT, false, 0, 0);
    };
    buffer("position", positions, 3);
    buffer("random", randoms, 4);
    buffer("color", particleColors, 3);

    const timeLocation = gl.getUniformLocation(program, "uTime");
    const spreadLocation = gl.getUniformLocation(program, "uSpread");
    const sizeLocation = gl.getUniformLocation(program, "uBaseSize");
    const randomnessLocation = gl.getUniformLocation(program, "uSizeRandomness");
    const modelLocation = gl.getUniformLocation(program, "modelMatrix");
    const viewLocation = gl.getUniformLocation(program, "viewMatrix");
    const projectionLocation = gl.getUniformLocation(program, "projectionMatrix");
    const model = new Float32Array(16), view = new Float32Array(16), projection = new Float32Array(16);
    let frame = 0;
    let last = performance.now();
    let elapsed = 0;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio, 1.5);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      perspective(projection, 15 * Math.PI / 180, canvas.width / canvas.height, 0.1, 1000);
      gl.uniformMatrix4fv(projectionLocation, false, projection);
      gl.uniform1f(sizeLocation, 100 * dpr);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(container);
    const animate = (now: number) => {
      frame = requestAnimationFrame(animate);
      elapsed += (now - last) * 0.1;
      last = now;
      gl.uniform1f(timeLocation, elapsed * 0.001);
      gl.uniform1f(spreadLocation, 10);
      gl.uniform1f(randomnessLocation, 1);
      translate(model, 0, 0, 0);
      rotateX(model, Math.sin(elapsed * 0.0002) * 0.1);
      rotateY(model, Math.cos(elapsed * 0.0005) * 0.15);
      rotateZ(model, elapsed * 0.0005);
      translate(view, 0, 0, -20);
      gl.uniformMatrix4fv(modelLocation, false, model);
      gl.uniformMatrix4fv(viewLocation, false, view);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.POINTS, 0, count);
    };
    frame = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.remove();
      gl.deleteProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
    };
  }, []);

  return <div ref={mountRef} className="particle-background" />;
}
