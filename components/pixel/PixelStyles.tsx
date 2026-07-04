/** Idle loops for the sprite grids — a distinct motion per character variant. */
export default function PixelStyles() {
  return (
    <style>{`
      /* ---- base rig (default = energetic walk) ---- */
      .px-sprite { animation: px-bob 0.62s ease-in-out infinite; }
      .px-armL { animation: px-armA 0.62s ease-in-out infinite; }
      .px-armR { animation: px-armB 0.62s ease-in-out infinite; }
      .px-legL { animation: px-legA 0.62s steps(2, end) infinite; }
      .px-legR { animation: px-legB 0.62s steps(2, end) infinite; }
      .px-shadow { animation: px-shadow 0.62s ease-in-out infinite; transform-box: fill-box; transform-origin: 50% 50%; }
      .px-eye { animation: px-blink 3.8s ease-in-out infinite; }
      .px-active.px-sprite { animation-duration: 0.32s; }
      .px-active .px-armL, .px-active .px-armR, .px-active .px-legL,
      .px-active .px-legR, .px-active .px-shadow { animation-duration: 0.28s; }

      @keyframes px-bob { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
      @keyframes px-armA { 0%,100% { transform: rotate(8deg); } 50% { transform: rotate(-10deg); } }
      @keyframes px-armB { 0%,100% { transform: rotate(-8deg); } 50% { transform: rotate(10deg); } }
      @keyframes px-legA { 0% { transform: translateY(0); } 50% { transform: translateY(-0.7px); } 100% { transform: translateY(0); } }
      @keyframes px-legB { 0% { transform: translateY(-0.7px); } 50% { transform: translateY(0); } 100% { transform: translateY(-0.7px); } }
      @keyframes px-shadow { 0%,100% { transform: scaleX(1); opacity: 0.35; } 50% { transform: scaleX(0.8); opacity: 0.22; } }
      @keyframes px-blink { 0%,93%,100% { transform: scaleY(1); } 96% { transform: scaleY(0.1); } }

      /* ---- ENERGETIC (Naruto, Lee, Kiba): fast high hop, wild arms ---- */
      .v-energetic.px-sprite { animation: v-hop 0.5s cubic-bezier(.3,.7,.4,1) infinite; }
      @keyframes v-hop { 0%,100% { transform: translateY(0) scaleY(1); } 30% { transform: translateY(-11px) scaleY(1.04); } 55% { transform: translateY(0) scaleY(0.92); } 70% { transform: translateY(-2px) scaleY(1); } }
      .v-energetic .px-armL { animation: v-arm-wide-a 0.5s ease-in-out infinite; }
      .v-energetic .px-armR { animation: v-arm-wide-b 0.5s ease-in-out infinite; }
      @keyframes v-arm-wide-a { 0%,100% { transform: rotate(20deg); } 50% { transform: rotate(-24deg); } }
      @keyframes v-arm-wide-b { 0%,100% { transform: rotate(-20deg); } 50% { transform: rotate(24deg); } }

      /* ---- CALM (Sasuke, Neji, Itachi): slow, minimal, arms still ---- */
      .v-calm.px-sprite { animation: px-bob 2.4s ease-in-out infinite; }
      .v-calm .px-armL, .v-calm .px-armR { animation: v-tiny 3s ease-in-out infinite; }
      .v-calm .px-legL, .v-calm .px-legR { animation: none; }
      @keyframes v-tiny { 0%,100% { transform: rotate(2deg); } 50% { transform: rotate(-2deg); } }

      /* ---- FLOAT (Gaara, Pain, Obito): hover, no legs, slow drift + turn ---- */
      .v-float.px-sprite { animation: v-float 3.2s ease-in-out infinite; }
      @keyframes v-float { 0%,100% { transform: translateY(0) rotate(-1.5deg); } 50% { transform: translateY(-9px) rotate(1.5deg); } }
      .v-float .px-legL, .v-float .px-legR { animation: none; }
      .v-float .px-armL { animation: v-tiny 3.2s ease-in-out infinite; }
      .v-float .px-armR { animation: v-tiny 3.2s ease-in-out infinite reverse; }
      .v-float .px-shadow { animation: v-shadow-float 3.2s ease-in-out infinite; transform-box: fill-box; transform-origin: 50% 50%; }
      @keyframes v-shadow-float { 0%,100% { transform: scaleX(0.9); opacity: 0.28; } 50% { transform: scaleX(0.65); opacity: 0.16; } }

      /* ---- FLASH (Minato): quick sharp bounce ---- */
      .v-flash.px-sprite { animation: v-flash 0.38s steps(3, end) infinite; }
      @keyframes v-flash { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-7px); } }

      /* ---- LAZY (Shikamaru, Choji): barely moving, slow slouch ---- */
      .v-lazy.px-sprite { animation: v-lazy 3.6s ease-in-out infinite; }
      @keyframes v-lazy { 0%,100% { transform: translateY(0) rotate(-1deg); } 50% { transform: translateY(-2px) rotate(1deg); } }
      .v-lazy .px-armL, .v-lazy .px-armR { animation: v-tiny 4s ease-in-out infinite; }
      .v-lazy .px-legL, .v-lazy .px-legR { animation: none; }

      /* ---- SHY (Hinata, Sakura, Ino): small quick side sway ---- */
      .v-shy.px-sprite { animation: v-sway-small 1.6s ease-in-out infinite; }
      @keyframes v-sway-small { 0%,100% { transform: translateY(0) rotate(-2.5deg); } 50% { transform: translateY(-2px) rotate(2.5deg); } }
      .v-shy .px-armL, .v-shy .px-armR { animation: v-tiny 1.6s ease-in-out infinite; }
      .v-shy .px-legL, .v-shy .px-legR { animation: none; }

      /* ---- BOLD (Jiraiya, Tsunade): big slow bob, wide confident arms ---- */
      .v-bold.px-sprite { animation: px-bob 1.1s ease-in-out infinite; }
      .v-bold .px-armL { animation: v-arm-wide-a 1.1s ease-in-out infinite; }
      .v-bold .px-armR { animation: v-arm-wide-b 1.1s ease-in-out infinite; }
      .v-bold .px-legL { animation: px-legA 1.1s steps(2,end) infinite; }
      .v-bold .px-legR { animation: px-legB 1.1s steps(2,end) infinite; }

      /* ---- SWAY (Kakashi, Temari): rock side to side ---- */
      .v-sway.px-sprite { animation: v-sway-big 1.8s ease-in-out infinite; transform-origin: 50% 100%; }
      @keyframes v-sway-big { 0%,100% { transform: rotate(-4deg); } 50% { transform: rotate(4deg); } }
      .v-sway .px-armL, .v-sway .px-armR { animation: v-tiny 1.8s ease-in-out infinite; }
      .v-sway .px-legL, .v-sway .px-legR { animation: none; }

      /* hover always energizes whatever the base motion is */
      .px-active.v-calm.px-sprite,
      .px-active.v-lazy.px-sprite,
      .px-active.v-float.px-sprite,
      .px-active.v-shy.px-sprite,
      .px-active.v-sway.px-sprite,
      .px-active.v-bold.px-sprite { animation-name: v-hop; animation-duration: 0.42s; }

      @media (prefers-reduced-motion: reduce) {
        .px-sprite, .px-armL, .px-armR, .px-legL, .px-legR, .px-shadow, .px-eye,
        [class*="v-"] { animation: none !important; }
      }
    `}</style>
  );
}
