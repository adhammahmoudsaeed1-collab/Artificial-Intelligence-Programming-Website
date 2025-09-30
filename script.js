tsParticles.load("tsparticles", {
  particles: {
    number: { value: 100 },
    color: { value: ["#00e5ff","#ff6a00","#ffb347"] },
    shape: { type: "circle" },
    opacity: { value: 0.5 },
    size: { value: { min:1, max:5 } },
    move: { enable: true, speed: 2, direction:"none", outModes:"bounce" }
  },
  interactivity: {
    events: { onhover: { enable:true, mode:"repulse" } }
  },
  detectRetina: true,
  background: { color:"#0f0f0f" }
});
