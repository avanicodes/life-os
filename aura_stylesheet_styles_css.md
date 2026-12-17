* {
  -webkit-tap-highlight-color: transparent;
}

body {
  background: #050507;
  color: #f4f4f5;
  font-family: 'Inter', sans-serif;
  overflow-x: hidden;
}

/* Animated Ambient Orbs */
@keyframes floatSlow {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(30px, -25px) scale(1.06); }
  66% { transform: translate(-20px, 20px) scale(0.95); }
}

.ambient-orb {
  position: fixed;
  border-radius: 9999px;
  filter: blur(110px);
  opacity: 0.42;
  pointer-events: none;
  z-index: 0;
  animation: floatSlow 18s ease-in-out infinite;
}

/* Glassmorphism Core */
.glass {
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.09) 0%, rgba(255, 255, 255, 0.03) 100%);
  backdrop-filter: blur(28px);
  -webkit-backdrop-filter: blur(28px);
  border: 1px solid rgba(255, 255, 255, 0.11);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.14);
}

.glass-pill {
  background: rgba(18, 18, 22, 0.72);
  backdrop-filter: blur(32px);
  -webkit-backdrop-filter: blur(32px);
  border: 1px solid rgba(255, 255, 255, 0.13);
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.12);
}

/* Tactile Spring Micro-Interactions */
.tactile {
  position: relative;
  overflow: hidden;
  transition: transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1), border-color 0.2s ease, background 0.2s ease;
  cursor: pointer;
}
.tactile:hover {
  border-color: rgba(255, 255, 255, 0.24);
}
.tactile:active {
  transform: scale(0.95);
}

/* Dreamy Center Orb */
@keyframes orbPulse {
  0%, 100% { transform: scale(1) rotate(0deg); filter: hue-rotate(0deg); }
  50% { transform: scale(1.04) rotate(180deg); filter: hue-rotate(18deg); }
}

.hero-orb {
  background: radial-gradient(circle at 30% 28%, #ffe4b5 0%, #f472b6 32%, #a855f7 66%, #38bdf8 100%);
  box-shadow: 0 0 65px rgba(244, 114, 182, 0.45), 0 0 110px rgba(168, 85, 247, 0.28), inset 0 0 32px rgba(255, 255, 255, 0.55);
  animation: orbPulse 14s ease-in-out infinite;
}

/* Click Ripple */
.ripple-el {
  position: absolute;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.28);
  transform: scale(0);
  animation: rippleAnim 0.55s ease-out forwards;
  pointer-events: none;
}

@keyframes rippleAnim {
  to { transform: scale(3.2); opacity: 0; }
}

/* Animated Water Glass Wave */
@keyframes waveShift {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

.water-wave-anim {
  animation: waveShift 2.8s linear infinite;
}

/* Scattered Collage Vision Board Pin */
.vision-pin {
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.55), inset 0 2px 3px rgba(255, 255, 255, 0.45);
}

.vision-card {
  transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), z-index 0.1s, box-shadow 0.3s ease;
}

.vision-card:hover {
  z-index: 30;
  transform: scale(1.06) rotate(0deg) !important;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.75);
}

/* Calming Period Breathing Orb */
@keyframes calmBreathe {
  0%, 100% { transform: scale(0.92); opacity: 0.75; box-shadow: 0 0 40px rgba(244, 114, 182, 0.3); }
  50% { transform: scale(1.12); opacity: 1; box-shadow: 0 0 75px rgba(244, 114, 182, 0.65), 0 0 110px rgba(192, 132, 252, 0.35); }
}

.calm-orb {
  background: radial-gradient(circle at 35% 35%, #fce7f3 0%, #f472b6 38%, #c084fc 75%, #818cf8 100%);
  animation: calmBreathe 8s ease-in-out infinite;
}

@keyframes ringExpand {
  0% { transform: scale(0.85); opacity: 0.55; }
  100% { transform: scale(1.45); opacity: 0; }
}

.calm-ring {
  animation: ringExpand 4s ease-out infinite;
}

::-webkit-scrollbar { width: 4px; height: 4px; }
::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.15); border-radius: 9999px; }