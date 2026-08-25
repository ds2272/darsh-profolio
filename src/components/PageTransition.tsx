"use client";

import { useEffect, useRef, useState } from "react";

type TransitionPhase = "idle" | "covering" | "revealing";

export function PageTransition() {
  const [phase, setPhase] = useState<TransitionPhase>("idle");
  const phaseRef = useRef<TransitionPhase>("idle");
  const targetRef = useRef<string | null>(null);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const clearTimers = () => {
      timersRef.current.forEach((timer) => window.clearTimeout(timer));
      timersRef.current = [];
    };

    const transitionTo = (target: string) => {
      if (phaseRef.current !== "idle") return;
      const section = document.querySelector<HTMLElement>(target);
      if (!section) return;

      targetRef.current = target;
      phaseRef.current = "covering";
      setPhase("covering");
      clearTimers();
      timersRef.current.push(window.setTimeout(() => {
        section.scrollIntoView({ behavior: "auto", block: "start" });
        window.history.replaceState(null, "", target);
        phaseRef.current = "revealing";
        setPhase("revealing");
      }, 420));
      timersRef.current.push(window.setTimeout(() => {
        phaseRef.current = "idle";
        setPhase("idle");
        targetRef.current = null;
      }, 1050));
    };

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest<HTMLAnchorElement>("a[href^='#']");
      if (!link) return;
      const target = link.getAttribute("href");
      if (!target || target === "#") return;
      event.preventDefault();
      transitionTo(target);
    };

    document.addEventListener("click", onClick);
    return () => {
      clearTimers();
      document.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <div className={`page-transition page-transition--${phase}`} aria-hidden="true">
      {Array.from({ length: 4 }, (_, index) => (
        <span key={index} style={{ "--slice-index": index } as React.CSSProperties} />
      ))}
    </div>
  );
}

export default PageTransition;
