export const site = {
  name: "Darsh Srivastava",
  monogram: "DS",
  email: "darshsrivas@gmail.com",
  github: "https://github.com/ds2272?tab=repositories",
  linkedin: "https://www.linkedin.com/in/darsh-srivastava",
  resume: "/resume.pdf",
};

export const bio = {
  intro: "I’m Darsh, a Computer Engineering student fascinated by what happens beneath the software we use every day. I’m drawn to understanding technology from the ground up—from digital logic and computer architecture to chip design, RTL, and embedded systems—and how these layers come together to bridge hardware and software. I enjoy taking an idea, breaking it down to its fundamentals, building it, testing where it fails, and iterating until it works. To me, engineering is less about simply knowing how something works and more about being able to",
  highlight: "build it yourself",
  outro: ". Whether I’m designing digital systems, writing software, or experimenting with hardware, I’m always looking for a deeper understanding of what’s happening underneath the interface.",
};

export const projects = [
  {number:"01",category:"hardware",title:"RISC-V Pipelined CPU",stack:["SystemVerilog","RTL","RISC-V","Verilator"],description:"A pipelined RISC-V processor built from the ground up to explore datapaths, control logic, instruction execution, and hardware verification.",github:"coming-soon"},
  {number:"05",category:"software",title:"Scarlet Rift",stack:["React Native","Expo","Maps","Location Services"],description:"A mobile facility occupancy map that uses anonymized location signals to identify Rutgers buildings, surface nearby facilities, and visualize occupancy levels at a glance.",github:"https://github.com/ds2272/Scarlet-Rift",demo:"https://photos.app.goo.gl/zJ7u8o3Wm2BU8J2r6"},
  {number:"06",category:"software",title:"DJ Board Interactive Toy",stack:["Onshape","CAD","Fabrication","Testing"],description:"A collaborative interactive toy design project coordinated with four engineers through CAD, fabrication, testing, and documentation. Precision measurements exposed tolerance issues, guiding iterative redesigns that improved prototype fit, reliability, and mechanical and electrical performance.",github:"coming-soon"},
  {number:"07",category:"software",title:"Rising Tides Floor Simulation",stack:["Java","2D Arrays","BFS","Union Find"],description:"A terrain-grid simulation of rising water using multi-source breadth-first search with elevation limits, plus Union Find analysis of land loss, island formation, connectivity, elevation extrema, and visible land area.",github:"coming-soon"},
  {number:"08",category:"software",title:"Playlist Management System",stack:["Java","Circular Linked Lists","OOP"],description:"A music playlist library built from scratch with circular linked lists for shuffle, reverse, and merge operations, strengthening node traversal, connection management, and object-oriented design.",github:"https://github.com/ds2272/Playlist-Management-System"},
];

export const certs = [
  {name:"Exploring C",issuer:"University of Michigan / Coursera",date:"Jan 15, 2026",verify:"https://coursera.org/verify/RG2L0EYQ9UJ9"},
];
