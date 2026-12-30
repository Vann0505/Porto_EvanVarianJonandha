import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

interface Firefly {
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
  speed: number;
  size: number;
}

const STARS = [
  { x: 28, y: 18, s: 1, d: 0.1 },
  { x: 56, y: 34, s: 2, d: 0.8 },
  { x: 84, y: 14, s: 1, d: 1.4 },
  { x: 118, y: 26, s: 1, d: 0.5 },
  { x: 148, y: 16, s: 2, d: 1.9 },
  { x: 175, y: 38, s: 1, d: 0.3 },
  { x: 205, y: 19, s: 1, d: 1.1 },
  { x: 238, y: 12, s: 2, d: 2.2 },
  { x: 274, y: 30, s: 1, d: 0.7 },
  { x: 305, y: 16, s: 1, d: 1.6 },
  { x: 336, y: 24, s: 2, d: 0.4 },
  { x: 365, y: 14, s: 1, d: 1.3 },
  { x: 432, y: 22, s: 1, d: 0.9 },
  { x: 458, y: 38, s: 2, d: 1.8 },
  { x: 42, y: 54, s: 1, d: 2.0 },
  { x: 96, y: 48, s: 1, d: 0.6 },
  { x: 162, y: 56, s: 1, d: 1.5 },
  { x: 318, y: 46, s: 1, d: 2.4 },
  { x: 376, y: 52, s: 1, d: 0.2 },
  { x: 446, y: 58, s: 1, d: 1.2 },
];

function PixelCloud({
  x,
  y,
  scale = 1,
  isNight,
}: {
  x: number;
  y: number;
  scale?: number;
  isNight: boolean;
}) {
  const top = isNight ? "#394B62" : "#FFFDF8";
  const mid = isNight ? "#2B394E" : "#F5F2E6";
  const base = isNight ? "#212D3F" : "#D6EBF5";

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <rect x="8" y="0" width="12" height="3" fill={top} />
      <rect x="4" y="3" width="22" height="3" fill={top} />
      <rect x="18" y="1" width="8" height="2" fill={top} />
      <rect x="1" y="6" width="30" height="4" fill={mid} />
      <rect x="3" y="10" width="26" height="2" fill={base} />
    </g>
  );
}

function PixelPineTree({
  x,
  y,
  isNight,
  variant = 0,
}: {
  x: number;
  y: number;
  isNight: boolean;
  variant?: number;
}) {
  const trunk = isNight ? "#2B211B" : "#6E4F35";
  const darkLeaf = isNight ? "#182820" : "#446E33";
  const midLeaf = isNight ? "#24382E" : "#5D8E45";
  const lightLeaf = isNight ? "#314B3E" : "#79A85B";

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Trunk */}
      <rect x="6" y="20" width="4" height="7" fill={trunk} />
      {/* Layered stepped pine crown */}
      <rect x="7" y="0" width="2" height="3" fill={lightLeaf} />
      <rect x="5" y="3" width="6" height="3" fill={midLeaf} />
      <rect x="5" y="3" width="3" height="3" fill={lightLeaf} />
      <rect x="3" y="6" width="10" height="4" fill={midLeaf} />
      <rect x="3" y="6" width="5" height="3" fill={lightLeaf} />
      <rect x="2" y="10" width="12" height="5" fill={darkLeaf} />
      <rect x="2" y="10" width="7" height="4" fill={midLeaf} />
      <rect x="0" y="15" width="16" height="6" fill={darkLeaf} />
      <rect x="1" y="15" width="8" height="4" fill={midLeaf} />
      {variant === 1 && (
        <rect x="3" y="11" width="3" height="2" fill={lightLeaf} />
      )}
    </g>
  );
}

function PixelOakTree({
  x,
  y,
  isNight,
  scale = 1,
}: {
  x: number;
  y: number;
  isNight: boolean;
  scale?: number;
}) {
  const trunk = isNight ? "#2E231D" : "#7C5A3E";
  const trunkShade = isNight ? "#1E1713" : "#5D422C";
  const darkLeaf = isNight ? "#192921" : "#4E7D3B";
  const midLeaf = isNight ? "#24382E" : "#79A85B";
  const hiLeaf = isNight ? "#334E40" : "#A7CC78";

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <rect x="9" y="18" width="5" height="11" fill={trunk} />
      <rect x="12" y="18" width="2" height="11" fill={trunkShade} />
      <rect x="7" y="27" width="9" height="2" fill={trunkShade} />

      <rect x="5" y="2" width="13" height="4" fill={hiLeaf} />
      <rect x="2" y="5" width="19" height="6" fill={midLeaf} />
      <rect x="3" y="4" width="10" height="4" fill={hiLeaf} />
      <rect x="1" y="10" width="21" height="6" fill={darkLeaf} />
      <rect x="2" y="9" width="13" height="5" fill={midLeaf} />
      <rect x="4" y="16" width="15" height="4" fill={darkLeaf} />
    </g>
  );
}

function PixelCottage({
  x,
  y,
  isNight,
}: {
  x: number;
  y: number;
  isNight: boolean;
}) {
  const roofTop = isNight ? "#4A3134" : "#B8533C";
  const roofMid = isNight ? "#3B2629" : "#9D422E";
  const roofTrim = isNight ? "#5D4A3E" : "#8B6848";
  const wall = isNight ? "#2B364B" : "#FFF5DF";
  const wallShade = isNight ? "#202B40" : "#EAD8B8";
  const timber = isNight ? "#192233" : "#7C5A3E";
  const door = isNight ? "#3A2A22" : "#6D4C32";
  const windowBg = isNight ? "#E8C987" : "#79B5D4";
  const windowCore = isNight ? "#FFF4C8" : "#B9E3F7";
  const chimney = isNight ? "#333D4F" : "#8E7B6B";

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Warm night ambient ground glow */}
      {isNight && (
        <>
          <rect
            x="2"
            y="38"
            width="52"
            height="4"
            fill="#E8C987"
            opacity="0.18"
          />
          <rect
            x="8"
            y="39"
            width="40"
            height="3"
            fill="#E8C987"
            opacity="0.24"
          />
        </>
      )}

      {/* Chimney & gentle smoke */}
      <rect x="38" y="1" width="6" height="11" fill={chimney} />
      <rect x="37" y="0" width="8" height="2" fill={roofTrim} />
      <g
        style={{
          animation: "chimney-smoke 4.4s ease-out infinite",
        }}
      >
        <rect
          x="40"
          y="-4"
          width="3"
          height="3"
          fill={isNight ? "#526580" : "#FFF9ED"}
          opacity="0.7"
        />
        <rect
          x="43"
          y="-8"
          width="4"
          height="3"
          fill={isNight ? "#41526B" : "#FFF9ED"}
          opacity="0.45"
        />
      </g>

      {/* Stepped pixel gable roof */}
      <rect x="14" y="4" width="28" height="3" fill={roofTop} />
      <rect x="10" y="7" width="36" height="3" fill={roofTop} />
      <rect x="6" y="10" width="44" height="4" fill={roofMid} />
      <rect x="3" y="14" width="50" height="4" fill={roofMid} />
      <rect x="2" y="18" width="52" height="2" fill={roofTrim} />

      {/* Main cottage walls + timber beams */}
      <rect x="6" y="20" width="44" height="19" fill={wall} />
      <rect x="38" y="20" width="12" height="19" fill={wallShade} />
      <rect x="6" y="20" width="2" height="19" fill={timber} />
      <rect x="48" y="20" width="2" height="19" fill={timber} />
      <rect x="25" y="20" width="2" height="19" fill={timber} />
      <rect x="6" y="20" width="44" height="2" fill={timber} />
      <rect x="5" y="37" width="46" height="2" fill={ roofTrim } />

      {/* Wooden Door + Step */}
      <rect x="13" y="26" width="8" height="12" fill={door} />
      <rect x="12" y="25" width="10" height="1" fill={timber} />
      <rect x="19" y="31" width="1" height="2" fill="#E8C987" />
      <rect x="11" y="38" width="12" height="2" fill={chimney} />

      {/* Glowing Cottage Windows + Flower Boxes */}
      <g className={isNight ? "animate-window-glow" : ""}>
        <rect x="30" y="24" width="7" height="7" fill={timber} />
        <rect x="31" y="25" width="5" height="5" fill={windowBg} />
        <rect x="31" y="25" width="2" height="2" fill={windowCore} />
        <rect x="33" y="25" width="1" height="5" fill={timber} />
        <rect x="31" y="27" width="5" height="1" fill={timber} />

        <rect x="40" y="24" width="6" height="7" fill={timber} />
        <rect x="41" y="25" width="4" height="5" fill={windowBg} />
        <rect x="41" y="25" width="2" height="2" fill={windowCore} />
      </g>

      {/* Window Planter Box */}
      <rect x="29" y="31" width="9" height="2" fill={roofTrim} />
      <rect
        x="30"
        y="30"
        width="7"
        height="1"
        fill={isNight ? "#24382E" : "#79A85B"}
      />
      <rect
        x="31"
        y="29"
        width="2"
        height="1"
        fill={isNight ? "#E8C987" : "#F3D58A"}
      />
      <rect
        x="35"
        y="29"
        width="2"
        height="1"
        fill={isNight ? "#C46D5E" : "#E46F5C"}
      />
    </g>
  );
}

function PixelBarnAndWorkshop({
  x,
  y,
  isNight,
}: {
  x: number;
  y: number;
  isNight: boolean;
}) {
  const roof = isNight ? "#333D52" : "#7B5B42";
  const roofHi = isNight ? "#414E66" : "#967154";
  const body = isNight ? "#3A2C2D" : "#AD5540";
  const bodyShade = isNight ? "#2A2022" : "#8F4231";
  const trim = isNight ? "#8796AB" : "#FFF5DF";
  const windowFill = isNight ? "#E8C987" : "#86C2DF";

  return (
    <g transform={`translate(${x}, ${y})`}>
      {isNight && (
        <rect
          x="4"
          y="33"
          width="38"
          height="3"
          fill="#E8C987"
          opacity="0.2"
        />
      )}
      {/* Gambrel Barn Roof */}
      <rect x="14" y="2" width="18" height="3" fill={roofHi} />
      <rect x="9" y="5" width="28" height="4" fill={roofHi} />
      <rect x="5" y="9" width="36" height="5" fill={roof} />
      <rect x="4" y="14" width="38" height="2" fill={trim} />

      {/* Barn Walls */}
      <rect x="7" y="16" width="32" height="18" fill={body} />
      <rect x="29" y="16" width="10" height="18" fill={bodyShade} />

      {/* Hayloft Window */}
      <rect x="19" y="10" width="8" height="6" fill={trim} />
      <rect
        x="20"
        y="11"
        width="6"
        height="4"
        fill={windowFill}
        className={isNight ? "animate-window-glow" : ""}
      />

      {/* Barn Double Timber Doors */}
      <rect x="14" y="21" width="14" height="13" fill={trim} />
      <rect
        x="15"
        y="22"
        width="12"
        height="12"
        fill={isNight ? "#261D1F" : "#7D392A"}
      />
      <rect x="20" y="22" width="2" height="12" fill={trim} />
      <rect x="15" y="27" width="12" height="1" fill={trim} />

      {/* Side Window */}
      <rect x="31" y="21" width="5" height="5" fill={trim} />
      <rect
        x="32"
        y="22"
        width="3"
        height="3"
        fill={windowFill}
        className={isNight ? "animate-window-glow" : ""}
      />
    </g>
  );
}

function PixelWindmill({
  x,
  y,
  isNight,
}: {
  x: number;
  y: number;
  isNight: boolean;
}) {
  const tower = isNight ? "#2B374C" : "#F5E9CE";
  const towerShade = isNight ? "#1F293A" : "#DECBA7";
  const cap = isNight ? "#473236" : "#9E4834";
  const blade = isNight ? "#98A7BC" : "#FFF8E8";
  const wood = isNight ? "#4E5F78" : "#8B6848";

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Tower */}
      <rect x="7" y="10" width="10" height="22" fill={tower} />
      <rect x="6" y="18" width="12" height="14" fill={tower} />
      <rect x="14" y="10" width="4" height="22" fill={towerShade} />
      <rect x="8" y="6" width="8" height="4" fill={cap} />
      <rect x="10" y="4" width="4" height="2" fill={cap} />
      <rect
        x="10"
        y="20"
        width="3"
        height="4"
        fill={isNight ? "#E8C987" : "#6D9BB5"}
      />
      <rect x="10" y="27" width="4" height="5" fill={wood} />

      {/* Rotating Sails */}
      <g
        style={{
          transformOrigin: "12px 12px",
        }}
        className="animate-windmill"
      >
        <rect x="11" y="-5" width="2" height="34" fill={wood} />
        <rect x="-5" y="11" width="34" height="2" fill={wood} />
        {/* Four pixel sail lattices */}
        <rect x="13" y="-4" width="3" height="11" fill={blade} opacity="0.9" />
        <rect x="8" y="17" width="3" height="11" fill={blade} opacity="0.9" />
        <rect x="17" y="13" width="11" height="3" fill={blade} opacity="0.9" />
        <rect x="-4" y="8" width="11" height="3" fill={blade} opacity="0.9" />
        <rect x="11" y="11" width="2" height="2" fill="#E8C987" />
      </g>
    </g>
  );
}

function PixelLanternPost({
  x,
  y,
  isNight,
}: {
  x: number;
  y: number;
  isNight: boolean;
}) {
  const post = isNight ? "#2D394D" : "#6D4F35";
  return (
    <g transform={`translate(${x}, ${y})`}>
      {isNight && (
        <>
          <rect
            x="-3"
            y="-2"
            width="12"
            height="10"
            fill="#E8C987"
            opacity="0.16"
          />
          <rect
            x="-1"
            y="0"
            width="8"
            height="6"
            fill="#E8C987"
            opacity="0.28"
          />
        </>
      )}
      <rect x="2" y="2" width="2" height="15" fill={post} />
      <rect x="2" y="1" width="5" height="1" fill={post} />
      <rect
        x="5"
        y="2"
        width="3"
        height="4"
        fill={isNight ? "#FFF2BE" : "#D9E8EE"}
      />
      <rect x="5" y="2" width="3" height="1" fill={post} />
    </g>
  );
}

export default function CountrysideScene() {
  const { isNight } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [walkerX, setWalkerX] = useState(118);
  const [walkerDir, setWalkerDir] = useState<1 | -1>(1);
  const [walkerStep, setWalkerStep] = useState(0);
  const [greetVisible, setGreetVisible] = useState(false);

  const { scrollY } = useScroll();
  const skyY = useTransform(scrollY, [0, 700], [0, 55]);
  const mountainY = useTransform(scrollY, [0, 700], [0, 42]);
  const hillY = useTransform(scrollY, [0, 700], [0, 26]);
  const villageY = useTransform(scrollY, [0, 700], [0, 14]);

  // Subtle walking developer character animation along the foreground village path
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let x = 118;
    let dir: 1 | -1 = 1;
    let tick = 0;

    const timer = window.setInterval(() => {
      tick += 1;
      x += dir * 0.9;
      if (x > 316) {
        dir = -1;
        setWalkerDir(-1);
      } else if (x < 96) {
        dir = 1;
        setWalkerDir(1);
      }
      setWalkerX(x);
      setWalkerStep(Math.floor(tick / 3) % 2);
    }, 95);

    return () => window.clearInterval(timer);
  }, []);

  // Lightweight ambient canvas for fireflies (Night) or sunlit pollen motes (Day)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let rafId = 0;

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const particles: Firefly[] = Array.from({ length: 26 }, () => ({
      x: Math.random() * (width || 1200),
      y: (height || 800) * (0.42 + Math.random() * 0.52),
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.22,
      phase: Math.random() * Math.PI * 2,
      speed: 0.02 + Math.random() * 0.025,
      size: Math.random() > 0.5 ? 4 : 3,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy + Math.sin(p.phase) * 0.08;
          p.phase += p.speed;

          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < height * 0.35) p.vy = Math.abs(p.vy);
          if (p.y > height * 0.96) p.vy = -Math.abs(p.vy);
        }

        const alpha = 0.25 + ((Math.sin(p.phase) + 1) / 2) * 0.65;

        if (isNight) {
          // Cozy glowing pixel fireflies
          ctx.fillStyle = `rgba(232, 201, 135, ${alpha * 0.25})`;
          ctx.fillRect(
            Math.round(p.x - p.size),
            Math.round(p.y - p.size),
            p.size * 3,
            p.size * 3
          );
          ctx.fillStyle = `rgba(255, 243, 196, ${alpha})`;
          ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
        } else {
          // Warm sunlit valley motes
          ctx.fillStyle = `rgba(255, 248, 224, ${alpha * 0.55})`;
          ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
        }
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(rafId);
    };
  }, [isNight]);

  // Dynamic theme colors for the pixel landscape
  const skyBands = isNight
    ? ["#101827", "#141E30", "#1A273D", "#22324B", "#2B3E59", "#334763"]
    : ["#79BEE3", "#90CCE9", "#A8D8F0", "#C5E6F3", "#E6ECC9", "#F3D999"];

  const farMountain = isNight ? "#1B293D" : "#7BA3B5";
  const farMountainShade = isNight ? "#152131" : "#678FA3";
  const midMountain = isNight ? "#213245" : "#5F8898";
  const mountainSnow = isNight ? "#4A607A" : "#EFF7FA";

  const backHill = isNight ? "#1E3028" : "#8EBA6B";
  const midHill = isNight ? "#24382E" : "#79A85B";
  const frontMeadow = isNight ? "#1B2B23" : "#68984C";
  const meadowHighlight = isNight ? "#2F483B" : "#D9E9A3";

  const riverFill = isNight ? "#293E58" : "#88C9E8";
  const riverSparkle = isNight ? "#E8C987" : "#FFF8E3";

  const pathTop = isNight ? "#3A3742" : "#D8B68E";
  const pathMain = isNight ? "#2D2B35" : "#C49D72";
  const pathBorder = isNight ? "#201F27" : "#8B6848";
  const fenceWood = isNight ? "#473B35" : "#8B6848";
  const fenceTop = isNight ? "#5C4D44" : "#A8815D";

  return (
    <div className="absolute inset-0 overflow-hidden select-none">
      {/* LAYER 1: Stepped Pixel Sky & Sun / Moon */}
      <motion.div style={{ y: skyY }} className="absolute inset-0">
        <svg
          viewBox="0 0 480 270"
          preserveAspectRatio="xMidYMax slice"
          className="h-full w-full pixel-art"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          {/* Stepped Pixel Sky Bands */}
          <rect x="0" y="0" width="480" height="36" fill={skyBands[0]} />
          <rect x="0" y="36" width="480" height="34" fill={skyBands[1]} />
          <rect x="0" y="70" width="480" height="34" fill={skyBands[2]} />
          <rect x="0" y="104" width="480" height="30" fill={skyBands[3]} />
          <rect x="0" y="134" width="480" height="26" fill={skyBands[4]} />
          <rect x="0" y="160" width="480" height="40" fill={skyBands[5]} />

          {/* Night Stars */}
          {isNight &&
            STARS.map((star, idx) => (
              <g
                key={idx}
                style={{
                  animation: `window-flicker ${2.4 + (idx % 3)}s ease-in-out ${star.d}s infinite`,
                }}
              >
                <rect
                  x={star.x}
                  y={star.y}
                  width={star.s}
                  height={star.s}
                  fill={idx % 4 === 0 ? "#E8C987" : "#F3EBDD"}
                />
              </g>
            ))}

          {/* Celestial Body: Sun (Day) or Glowing Moon (Night) */}
          {isNight ? (
            <g transform="translate(392, 26)">
              <rect
                x="-6"
                y="-6"
                width="28"
                height="28"
                fill="#E8C987"
                opacity="0.1"
              />
              <rect
                x="-3"
                y="-3"
                width="22"
                height="22"
                fill="#E8C987"
                opacity="0.16"
              />
              <rect x="4" y="0" width="8" height="2" fill="#F3EBDD" />
              <rect x="2" y="2" width="12" height="2" fill="#F3EBDD" />
              <rect x="0" y="4" width="16" height="8" fill="#F3EBDD" />
              <rect x="2" y="12" width="12" height="2" fill="#F3EBDD" />
              <rect x="4" y="14" width="8" height="2" fill="#E8C987" />
              {/* Subtle moon craters */}
              <rect x="5" y="5" width="3" height="2" fill="#D8CEBC" />
              <rect x="10" y="9" width="2" height="2" fill="#D8CEBC" />
            </g>
          ) : (
            <g transform="translate(390, 26)">
              <rect
                x="-7"
                y="-7"
                width="32"
                height="32"
                fill="#F3D58A"
                opacity="0.24"
              />
              <rect
                x="-3"
                y="-3"
                width="24"
                height="24"
                fill="#F3D58A"
                opacity="0.4"
              />
              <rect x="5" y="0" width="8" height="2" fill="#F3D58A" />
              <rect x="2" y="2" width="14" height="3" fill="#F3D58A" />
              <rect x="0" y="5" width="18" height="8" fill="#FFF5DF" />
              <rect x="2" y="13" width="14" height="3" fill="#F3D58A" />
              <rect x="5" y="16" width="8" height="2" fill="#F3D58A" />
            </g>
          )}
        </svg>
      </motion.div>

      {/* LAYER 2: Slowly Drifting Pixel Clouds & Birds */}
      <motion.div
        style={{ y: skyY }}
        className="pointer-events-none absolute inset-0"
      >
        <svg
          viewBox="0 0 480 270"
          preserveAspectRatio="xMidYMax slice"
          className="h-full w-full pixel-art"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          <g
            style={{
              animation: "cloud-drift-slow 78s linear infinite",
            }}
          >
            <PixelCloud x={18} y={24} scale={1.15} isNight={isNight} />
            <PixelCloud x={210} y={40} scale={0.9} isNight={isNight} />
            <PixelCloud x={355} y={20} scale={1.05} isNight={isNight} />
          </g>
          <g
            style={{
              animation: "cloud-drift-slow 105s linear -42s infinite",
            }}
          >
            <PixelCloud x={85} y={56} scale={0.85} isNight={isNight} />
            <PixelCloud x={310} y={50} scale={1.1} isNight={isNight} />
          </g>

          {/* Peaceful Flying Pixel Birds in Day Mode */}
          {!isNight && (
            <g
              style={{
                animation: "cloud-drift-slow 54s linear -12s infinite",
              }}
            >
              <g transform="translate(90, 48)">
                <rect x="0" y="0" width="2" height="1" fill="#3B5342" />
                <rect x="2" y="1" width="2" height="1" fill="#3B5342" />
                <rect x="4" y="0" width="2" height="1" fill="#3B5342" />
              </g>
              <g transform="translate(102, 43)">
                <rect x="0" y="1" width="2" height="1" fill="#3B5342" />
                <rect x="2" y="0" width="2" height="1" fill="#3B5342" />
                <rect x="4" y="1" width="2" height="1" fill="#3B5342" />
              </g>
              <g transform="translate(111, 51)">
                <rect x="0" y="0" width="2" height="1" fill="#3B5342" />
                <rect x="2" y="1" width="1" height="1" fill="#3B5342" />
                <rect x="3" y="0" width="2" height="1" fill="#3B5342" />
              </g>
            </g>
          )}
        </svg>
      </motion.div>

      {/* LAYER 3: Distant Stepped Pixel Mountain Ranges */}
      <motion.div
        style={{ y: mountainY }}
        className="pointer-events-none absolute inset-0"
      >
        <svg
          viewBox="0 0 480 270"
          preserveAspectRatio="xMidYMax slice"
          className="h-full w-full pixel-art"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          {/* Far Left Mountain Peak */}
          <polygon
            points="0,185 0,148 16,148 16,140 30,140 30,130 44,130 44,122 58,122 58,116 70,116 70,122 84,122 84,132 100,132 100,142 118,142 118,152 140,152 140,185"
            fill={farMountain}
          />
          {/* Shaded Slope + Snow Crest */}
          <polygon
            points="70,116 70,185 140,185 140,152 118,152 118,142 100,142 100,132 84,132 84,122 70,122"
            fill={farMountainShade}
          />
          <rect x="56" y="116" width="16" height="5" fill={mountainSnow} />
          <rect x="46" y="121" width="34" height="4" fill={mountainSnow} />

          {/* Far Right Grand Valley Peaks */}
          <polygon
            points="270,185 270,156 292,156 292,146 314,146 314,135 336,135 336,125 354,125 354,117 370,117 370,124 388,124 388,134 408,134 408,128 426,128 426,120 442,120 442,128 460,128 460,138 480,138 480,185"
            fill={farMountain}
          />
          <polygon
            points="370,117 370,185 415,185 415,134 388,134 388,124 370,124"
            fill={farMountainShade}
          />
          <polygon
            points="442,120 442,185 480,185 480,138 460,138 460,128 442,128"
            fill={farMountainShade}
          />
          <rect x="352" y="117" width="20" height="5" fill={mountainSnow} />
          <rect x="340" y="122" width="38" height="4" fill={mountainSnow} />
          <rect x="424" y="120" width="20" height="5" fill={mountainSnow} />

          {/* Mid-distance Central Ridge */}
          <polygon
            points="105,190 105,162 132,162 132,154 164,154 164,148 202,148 202,154 238,154 238,160 284,160 284,154 316,154 316,190"
            fill={midMountain}
          />
        </svg>
      </motion.div>

      {/* LAYER 4: Rolling Countryside Hills, Pine Ridge, Windmill & Shimmering Brook */}
      <motion.div
        style={{ y: hillY }}
        className="pointer-events-none absolute inset-0"
      >
        <svg
          viewBox="0 0 480 270"
          preserveAspectRatio="xMidYMax slice"
          className="h-full w-full pixel-art"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          {/* Back Rolling Pasture Hills */}
          <rect x="0" y="168" width="150" height="45" fill={backHill} />
          <rect x="24" y="163" width="106" height="6" fill={backHill} />
          <rect x="48" y="159" width="60" height="5" fill={backHill} />

          <rect x="285" y="164" width="195" height="50" fill={backHill} />
          <rect x="315" y="158" width="155" height="7" fill={backHill} />
          <rect x="348" y="154" width="102" height="5" fill={backHill} />

          {/* Distant Pine Trees & Countryside Windmill */}
          <PixelPineTree x={22} y={142} isNight={isNight} />
          <PixelPineTree x={38} y={139} isNight={isNight} variant={1} />
          <PixelPineTree x={56} y={144} isNight={isNight} />
          <PixelPineTree x={332} y={137} isNight={isNight} variant={1} />
          <PixelPineTree x={350} y={135} isNight={isNight} />
          <PixelWindmill x={402} y={126} isNight={isNight} />
          <PixelPineTree x={436} y={138} isNight={isNight} variant={1} />
          <PixelPineTree x={452} y={142} isNight={isNight} />

          {/* Midground Terraced Meadow */}
          <rect x="0" y="182" width="480" height="48" fill={midHill} />
          <rect x="0" y="177" width="190" height="6" fill={midHill} />
          <rect x="255" y="176" width="225" height="7" fill={midHill} />
          {/* Sunlit / Moonlit Pixel Grass Terrace Trim */}
          <rect
            x="12"
            y="177"
            width="95"
            height="2"
            fill={meadowHighlight}
            opacity={isNight ? 0.35 : 0.65}
          />
          <rect
            x="275"
            y="176"
            width="140"
            height="2"
            fill={meadowHighlight}
            opacity={isNight ? 0.35 : 0.65}
          />

          {/* Winding Countryside Brook / Creek */}
          <rect x="184" y="183" width="66" height="8" fill={riverFill} />
          <rect x="174" y="191" width="70" height="9" fill={riverFill} />
          <rect x="166" y="200" width="68" height="10" fill={riverFill} />
          <g className="animate-water">
            <rect
              x="196"
              y="186"
              width="12"
              height="1"
              fill={riverSparkle}
              opacity="0.75"
            />
            <rect
              x="184"
              y="194"
              width="16"
              height="1"
              fill={riverSparkle}
              opacity="0.7"
            />
            <rect
              x="208"
              y="203"
              width="14"
              height="1"
              fill={riverSparkle}
              opacity="0.8"
            />
          </g>

          {/* Small Wooden Footbridge across the Creek */}
          <rect x="176" y="196" width="56" height="3" fill={fenceTop} />
          <rect x="174" y="199" width="60" height="3" fill={fenceWood} />
          <rect x="180" y="192" width="2" height="7" fill={fenceWood} />
          <rect x="203" y="192" width="2" height="7" fill={fenceWood} />
          <rect x="226" y="192" width="2" height="7" fill={fenceWood} />
          <rect x="180" y="193" width="48" height="1" fill={fenceTop} />
        </svg>
      </motion.div>

      {/* LAYER 5: Cozy Stardew Village Cottages, Barn, Trees & Glowing Lanterns */}
      <motion.div
        style={{ y: villageY }}
        className="pointer-events-none absolute inset-0"
      >
        <svg
          viewBox="0 0 480 270"
          preserveAspectRatio="xMidYMax slice"
          className="h-full w-full pixel-art"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          {/* Foreground Meadow Base */}
          <rect x="0" y="210" width="480" height="60" fill={frontMeadow} />
          <rect
            x="0"
            y="210"
            width="480"
            height="2"
            fill={meadowHighlight}
            opacity={isNight ? 0.3 : 0.55}
          />

          {/* Village Oak & Pine Trees */}
          <g className="animate-foliage-sway">
            <PixelOakTree x={10} y={182} isNight={isNight} scale={1.15} />
          </g>
          <PixelOakTree x={104} y={184} isNight={isNight} scale={0.95} />
          <PixelPineTree x={132} y={186} isNight={isNight} variant={1} />

          {/* Left Cozy Timber Cottage */}
          <PixelCottage x={42} y={175} isNight={isNight} />

          {/* Right Countryside Barn & Second Cottage */}
          <PixelBarnAndWorkshop x={294} y={180} isNight={isNight} />
          <PixelOakTree x={342} y={184} isNight={isNight} scale={1.0} />
          <PixelCottage x={372} y={177} isNight={isNight} />
          <g className="animate-foliage-sway">
            <PixelOakTree x={436} y={180} isNight={isNight} scale={1.2} />
          </g>

          {/* Rustic Split-Rail Wooden Fences */}
          {Array.from({ length: 8 }).map((_, i) => {
            const fx = 102 + i * 9;
            return (
              <g key={`f1-${i}`}>
                <rect x={fx} y="209" width="2" height="7" fill={fenceWood} />
                {i < 7 && (
                  <>
                    <rect
                      x={fx + 2}
                      y="211"
                      width="7"
                      height="1"
                      fill={fenceTop}
                    />
                    <rect
                      x={fx + 2}
                      y="214"
                      width="7"
                      height="1"
                      fill={fenceWood}
                    />
                  </>
                )}
              </g>
            );
          })}

          {Array.from({ length: 7 }).map((_, i) => {
            const fx = 236 + i * 9;
            return (
              <g key={`f2-${i}`}>
                <rect x={fx} y="209" width="2" height="7" fill={fenceWood} />
                {i < 6 && (
                  <>
                    <rect
                      x={fx + 2}
                      y="211"
                      width="7"
                      height="1"
                      fill={fenceTop}
                    />
                    <rect
                      x={fx + 2}
                      y="214"
                      width="7"
                      height="1"
                      fill={fenceWood}
                    />
                  </>
                )}
              </g>
            );
          })}

          {/* Village Street Lanterns */}
          <PixelLanternPost x={96} y={205} isNight={isNight} />
          <PixelLanternPost x={282} y={205} isNight={isNight} />
          <PixelLanternPost x={366} y={205} isNight={isNight} />

          {/* Countryside Cobblestone & Dirt Walking Path */}
          <rect x="0" y="224" width="480" height="2" fill={pathBorder} />
          <rect x="0" y="226" width="480" height="3" fill={pathTop} />
          <rect x="0" y="229" width="480" height="12" fill={pathMain} />
          <rect x="0" y="241" width="480" height="2" fill={pathBorder} />

          {/* Stepping Stones Texture Along Path */}
          {[
            22, 48, 76, 110, 142, 174, 208, 240, 276, 308, 344, 382, 418, 452,
          ].map((sx, idx) => (
            <rect
              key={sx}
              x={sx}
              y={231 + (idx % 2) * 4}
              width={idx % 3 === 0 ? 10 : 7}
              height="3"
              fill={idx % 2 === 0 ? pathTop : pathBorder}
              opacity="0.55"
            />
          ))}

          {/* Foreground Grass Strip, Bushes & Wildflowers */}
          <rect x="0" y="243" width="480" height="27" fill={frontMeadow} />
          {[
            16, 34, 62, 88, 124, 156, 192, 224, 260, 298, 330, 362, 404, 438,
            464,
          ].map((gx, idx) => (
            <g key={gx}>
              <rect
                x={gx}
                y={245 + (idx % 2) * 4}
                width="6"
                height="3"
                fill={midHill}
              />
              <rect
                x={gx + 2}
                y={244 + (idx % 2) * 4}
                width="2"
                height="2"
                fill={
                  idx % 3 === 0
                    ? "#F3D58A"
                    : idx % 3 === 1
                      ? isNight
                        ? "#8FA8C8"
                        : "#FFF5DF"
                      : "#E07A68"
                }
              />
            </g>
          ))}
        </svg>
      </motion.div>

      {/* LAYER 6: Interactive Walking Pixel Developer Character on the Path */}
      <div className="pointer-events-none absolute inset-0">
        <svg
          viewBox="0 0 480 270"
          preserveAspectRatio="xMidYMax slice"
          className="h-full w-full pixel-art"
          shapeRendering="crispEdges"
        >
          <g
            transform={`translate(${walkerX}, 217)`}
            className="pointer-events-auto cursor-pointer"
            onMouseEnter={() => setGreetVisible(true)}
            onMouseLeave={() => setGreetVisible(false)}
            onClick={() => setGreetVisible((prev) => !prev)}
          >
            {/* Friendly Tiny Pixel Speech Bubble on Hover/Tap */}
            {greetVisible && (
              <g transform="translate(-18, -16)">
                <rect
                  x="0"
                  y="0"
                  width="46"
                  height="11"
                  fill={isNight ? "#202B40" : "#FFF5DF"}
                />
                <rect
                  x="1"
                  y="1"
                  width="44"
                  height="9"
                  fill={isNight ? "#101827" : "#FFFDF7"}
                />
                <rect x="20" y="11" width="3" height="2" fill="#E8C987" />
                {/* Pixel Heart / Sparkle Emblem */}
                <rect x="20" y="3" width="2" height="2" fill="#E06D5A" />
                <rect x="23" y="3" width="2" height="2" fill="#E06D5A" />
                <rect x="20" y="5" width="5" height="2" fill="#E06D5A" />
                <rect x="21" y="7" width="3" height="1" fill="#E06D5A" />
              </g>
            )}

            {/* Character Shadow */}
            <rect
              x="1"
              y="16"
              width="8"
              height="2"
              fill="#101827"
              opacity="0.32"
            />

            {/* Flipped horizontally when walking left */}
            <g
              transform={
                walkerDir === -1 ? "translate(10, 0) scale(-1, 1)" : undefined
              }
            >
              {/* Hair */}
              <rect x="2" y="0" width="6" height="3" fill="#2A211D" />
              <rect x="1" y="1" width="2" height="3" fill="#2A211D" />
              {/* Face */}
              <rect x="3" y="2" width="5" height="4" fill="#F2C8A2" />
              <rect x="6" y="3" width="1" height="1" fill="#1D242B" />
              {/* Backpack */}
              <rect x="0" y="6" width="3" height="6" fill="#8B6848" />
              {/* Countryside Green Jacket & Cream Shirt */}
              <rect x="2" y="6" width="6" height="6" fill="#4E7D3B" />
              <rect x="5" y="6" width="2" height="5" fill="#FFF5DF" />
              {/* Animated Walking Legs */}
              {walkerStep === 0 ? (
                <>
                  <rect x="2" y="12" width="2" height="4" fill="#32445C" />
                  <rect x="6" y="12" width="2" height="3" fill="#27364A" />
                  <rect x="2" y="15" width="3" height="1" fill="#5C402B" />
                </>
              ) : (
                <>
                  <rect x="3" y="12" width="2" height="3" fill="#27364A" />
                  <rect x="5" y="12" width="2" height="4" fill="#32445C" />
                  <rect x="5" y="15" width="3" height="1" fill="#5C402B" />
                </>
              )}
            </g>
          </g>
        </svg>
      </div>

      {/* LAYER 7: Ambient Fireflies / Sunlit Motes Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
    </div>
  );
}
