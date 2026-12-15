import { useEffect, useRef } from "react";

const PIXEL_SCALE = 4;

// Sky color stops for smooth scroll-based day -> twilight -> starry night transition
const SKY_STAGES = [
  {
    top: [44, 108, 224],
    mid: [82, 148, 252],
    bot: [148, 200, 255],
    cloudLight: [255, 255, 255],
    cloudMid: [226, 240, 255],
    cloudShade: [164, 198, 242],
    hillFar: [74, 128, 214],
    hillNear: [48, 96, 178],
    starAlpha: 0.08,
  },
  {
    top: [32, 74, 168],
    mid: [62, 110, 206],
    bot: [122, 156, 226],
    cloudLight: [255, 248, 232],
    cloudMid: [224, 226, 248],
    cloudShade: [140, 158, 214],
    hillFar: [54, 86, 166],
    hillNear: [34, 60, 130],
    starAlpha: 0.35,
  },
  {
    top: [22, 34, 82],
    mid: [38, 56, 122],
    bot: [68, 86, 158],
    cloudLight: [204, 214, 245],
    cloudMid: [144, 160, 210],
    cloudShade: [86, 102, 158],
    hillFar: [30, 44, 96],
    hillNear: [20, 30, 68],
    starAlpha: 0.78,
  },
  {
    top: [13, 18, 38],
    mid: [22, 31, 64],
    bot: [36, 49, 96],
    cloudLight: [152, 168, 212],
    cloudMid: [96, 112, 162],
    cloudShade: [54, 68, 112],
    hillFar: [20, 28, 58],
    hillNear: [12, 18, 38],
    starAlpha: 1.0,
  },
];

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function lerpColor(c1, c2, t) {
  return [
    Math.round(lerp(c1[0], c2[0], t)),
    Math.round(lerp(c1[1], c2[1], t)),
    Math.round(lerp(c1[2], c2[2], t)),
  ];
}

function rgb(c, a = 1) {
  return a === 1
    ? `rgb(${c[0]},${c[1]},${c[2]})`
    : `rgba(${c[0]},${c[1]},${c[2]},${a})`;
}

function getSkyPalette(progress) {
  const clamped = Math.max(0, Math.min(1, progress));
  const scaled = clamped * (SKY_STAGES.length - 1);
  const idx = Math.min(SKY_STAGES.length - 2, Math.floor(scaled));
  const t = scaled - idx;
  const a = SKY_STAGES[idx];
  const b = SKY_STAGES[idx + 1];
  return {
    top: lerpColor(a.top, b.top, t),
    mid: lerpColor(a.mid, b.mid, t),
    bot: lerpColor(a.bot, b.bot, t),
    cloudLight: lerpColor(a.cloudLight, b.cloudLight, t),
    cloudMid: lerpColor(a.cloudMid, b.cloudMid, t),
    cloudShade: lerpColor(a.cloudShade, b.cloudShade, t),
    hillFar: lerpColor(a.hillFar, b.hillFar, t),
    hillNear: lerpColor(a.hillNear, b.hillNear, t),
    starAlpha: lerp(a.starAlpha, b.starAlpha, t),
  };
}

// 16-bit style multi-shaded pixel cloud template
function drawPixelCloud(ctx, x, y, scale, palette) {
  const px = Math.round(x);
  const py = Math.round(y);
  const s = scale;

  // Underside shadow
  ctx.fillStyle = rgb(palette.cloudShade);
  ctx.fillRect(px + 2 * s, py + 5 * s, 14 * s, 2 * s);
  ctx.fillRect(px + 1 * s, py + 4 * s, 16 * s, 1 * s);

  // Mid body
  ctx.fillStyle = rgb(palette.cloudMid);
  ctx.fillRect(px + 1 * s, py + 3 * s, 16 * s, 2 * s);
  ctx.fillRect(px + 3 * s, py + 1 * s, 5 * s, 3 * s);
  ctx.fillRect(px + 8 * s, py + 0 * s, 6 * s, 4 * s);

  // Top highlight
  ctx.fillStyle = rgb(palette.cloudLight);
  ctx.fillRect(px + 4 * s, py + 1 * s, 3 * s, 1 * s);
  ctx.fillRect(px + 9 * s, py + 0 * s, 4 * s, 1 * s);
  ctx.fillRect(px + 2 * s, py + 3 * s, 13 * s, 1 * s);
}

export function PixelSkyScene() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let lastTime = performance.now();

    const pointer = {
      targetX: 0.5,
      targetY: 0.5,
      x: 0.5,
      y: 0.5,
      active: false,
    };

    const clouds = [];
    const stars = [];
    const sparks = [];
    const meteors = [];
    let meteorCooldown = 2.4;

    const initScene = () => {
      width = Math.max(240, Math.ceil(window.innerWidth / PIXEL_SCALE));
      height = Math.max(160, Math.ceil(window.innerHeight / PIXEL_SCALE));
      canvas.width = width;
      canvas.height = height;
      ctx.imageSmoothingEnabled = false;

      clouds.length = 0;
      const cloudCount = Math.max(9, Math.floor(width / 42));
      for (let i = 0; i < cloudCount; i++) {
        const layer = i % 3; // 0 = far, 1 = mid, 2 = near
        clouds.push({
          x: Math.random() * (width + 60) - 30,
          y: 12 + Math.random() * (height * 0.62),
          speed: 2.2 + layer * 2.4 + Math.random() * 1.5,
          scale: layer === 0 ? 1 : layer === 1 ? 2 : 3,
          layer,
          bobPhase: Math.random() * Math.PI * 2,
        });
      }

      stars.length = 0;
      const starCount = Math.max(55, Math.floor((width * height) / 1100));
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.floor(Math.random() * width),
          y: Math.floor(Math.random() * height * 0.82),
          phase: Math.random() * Math.PI * 2,
          speed: 1.2 + Math.random() * 2.4,
          big: Math.random() > 0.78,
          tint:
            Math.random() > 0.75
              ? "#FFE58F"
              : Math.random() > 0.5
              ? "#BAE6FD"
              : "#FFFFFF",
        });
      }

      sparks.length = 0;
      const sparkColors = ["#FFD700", "#FFF3A1", "#7DF9FF", "#FFFFFF"];
      for (let i = 0; i < 34; i++) {
        sparks.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 4,
          vy: -(3 + Math.random() * 5.5),
          size: Math.random() > 0.7 ? 2 : 1,
          color: sparkColors[i % sparkColors.length],
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    const handleMouseMove = (e) => {
      pointer.targetX = e.clientX / window.innerWidth;
      pointer.targetY = e.clientY / window.innerHeight;
      pointer.active = true;
    };

    const handleMouseLeave = () => {
      pointer.active = false;
    };

    initScene();
    window.addEventListener("resize", initScene);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseleave", handleMouseLeave);

    const drawSkyGradient = (palette) => {
      // Discrete pixel-art dithered bands for authentic retro feel
      const bands = 18;
      const bandH = Math.ceil(height / bands);
      for (let i = 0; i < bands; i++) {
        const t = i / (bands - 1);
        const col =
          t < 0.5
            ? lerpColor(palette.top, palette.mid, t * 2)
            : lerpColor(palette.mid, palette.bot, (t - 0.5) * 2);
        ctx.fillStyle = rgb(col);
        ctx.fillRect(0, i * bandH, width, bandH + 1);
      }
    };

    const drawCelestial = (palette, scrollProgress, time) => {
      // Retro pixel sun in daytime -> fades into crescent pixel moon at night
      const sunAlpha = Math.max(0, 1 - scrollProgress * 2.1);
      if (sunAlpha > 0.02) {
        const sx = Math.round(width * 0.84 - (pointer.x - 0.5) * 6);
        const sy = Math.round(28 + scrollProgress * 45 - (pointer.y - 0.5) * 4);
        const pulse = Math.sin(time * 2) > 0 ? 1 : 0;

        ctx.fillStyle = `rgba(255, 241, 150, ${sunAlpha * 0.16})`;
        ctx.fillRect(sx - 12 - pulse, sy - 12 - pulse, 24 + pulse * 2, 24 + pulse * 2);
        ctx.fillStyle = `rgba(255, 232, 117, ${sunAlpha * 0.35})`;
        ctx.fillRect(sx - 8, sy - 8, 16, 16);
        ctx.fillStyle = `rgba(255, 245, 175, ${sunAlpha})`;
        ctx.fillRect(sx - 5, sy - 5, 10, 10);
        ctx.fillRect(sx - 6, sy - 3, 12, 6);
        ctx.fillRect(sx - 3, sy - 6, 6, 12);
      }

      const moonAlpha = Math.max(0, (scrollProgress - 0.45) * 1.85);
      if (moonAlpha > 0.02) {
        const mx = Math.round(width * 0.86 - (pointer.x - 0.5) * 5);
        const my = Math.round(28 - (pointer.y - 0.5) * 3);
        ctx.fillStyle = `rgba(219, 234, 254, ${moonAlpha * 0.15})`;
        ctx.fillRect(mx - 10, my - 10, 20, 20);
        ctx.fillStyle = `rgba(254, 249, 195, ${moonAlpha})`;
        ctx.fillRect(mx - 5, my - 5, 10, 10);
        ctx.fillRect(mx - 6, my - 3, 12, 6);
        ctx.fillRect(mx - 3, my - 6, 6, 12);
        // Carve crescent shadow
        ctx.fillStyle = rgb(palette.top);
        ctx.fillRect(mx - 1, my - 5, 6, 8);
        ctx.fillRect(mx + 1, my - 3, 5, 5);
      }
    };

    const drawHorizon = (palette, scrollProgress) => {
      // Distant layered pixel ridge silhouette at the bottom edge
      const baseFar = height - 20;
      const baseNear = height - 10;
      const shiftFar = (pointer.x - 0.5) * 10 + scrollProgress * 22;
      const shiftNear = (pointer.x - 0.5) * 18 + scrollProgress * 38;

      ctx.fillStyle = rgb(palette.hillFar, 0.55);
      for (let x = 0; x < width; x += 4) {
        const h =
          Math.floor(
            Math.sin((x + shiftFar) * 0.035) * 8 +
              Math.cos((x + shiftFar) * 0.08) * 4
          ) + 12;
        ctx.fillRect(x, baseFar - h, 4, height - (baseFar - h));
      }

      ctx.fillStyle = rgb(palette.hillNear, 0.65);
      for (let x = 0; x < width; x += 4) {
        const h =
          Math.floor(
            Math.sin((x + shiftNear) * 0.055 + 1.4) * 6 +
              Math.cos((x + shiftNear) * 0.11) * 3
          ) + 7;
        ctx.fillRect(x, baseNear - h, 4, height - (baseNear - h));
      }
    };

    const renderFrame = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const time = now / 1000;

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const scrollProgress = Math.max(
        0,
        Math.min(1, window.scrollY / maxScroll)
      );

      pointer.x = lerp(pointer.x, pointer.targetX, 0.06);
      pointer.y = lerp(pointer.y, pointer.targetY, 0.06);

      const palette = getSkyPalette(scrollProgress);

      // 1. Sky bands
      drawSkyGradient(palette);

      // 2. Twinkling pixel stars
      for (let i = 0; i < stars.length; i++) {
        const st = stars[i];
        const twinkle = 0.45 + 0.55 * Math.sin(time * st.speed + st.phase);
        const alpha = palette.starAlpha * twinkle;
        if (alpha < 0.04) continue;
        ctx.globalAlpha = Math.min(1, alpha);
        ctx.fillStyle = st.tint;
        const sx = Math.round(st.x - (pointer.x - 0.5) * 4);
        const sy = Math.round(st.y - (pointer.y - 0.5) * 3);
        ctx.fillRect(sx, sy, 1, 1);
        if (st.big && twinkle > 0.72) {
          ctx.fillRect(sx - 1, sy, 3, 1);
          ctx.fillRect(sx, sy - 1, 1, 3);
        }
      }
      ctx.globalAlpha = 1;

      // 3. Sun / Moon
      drawCelestial(palette, scrollProgress, time);

      // 4. Pixel shooting stars (especially visible in twilight/night)
      if (!reducedMotion) {
        meteorCooldown -= dt;
        if (meteorCooldown <= 0 && palette.starAlpha > 0.25) {
          meteors.push({
            x: width * (0.25 + Math.random() * 0.7),
            y: Math.random() * height * 0.3,
            vx: -(65 + Math.random() * 45),
            vy: 28 + Math.random() * 20,
            life: 0,
            maxLife: 0.75 + Math.random() * 0.45,
          });
          meteorCooldown = 2.8 + Math.random() * 4.2;
        }
      }

      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        m.life += dt;
        const fade = 1 - m.life / m.maxLife;
        if (fade <= 0) {
          meteors.splice(i, 1);
          continue;
        }
        for (let t = 0; t < 7; t++) {
          const tx = Math.round(m.x - m.vx * 0.012 * t);
          const ty = Math.round(m.y - m.vy * 0.012 * t);
          ctx.fillStyle =
            t === 0
              ? `rgba(255, 255, 255, ${fade})`
              : `rgba(255, 226, 112, ${fade * (1 - t / 7) * 0.85})`;
          ctx.fillRect(tx, ty, t === 0 ? 2 : 1, t === 0 ? 2 : 1);
        }
      }

      // 5. Layered parallax pixel clouds
      for (let i = 0; i < clouds.length; i++) {
        const c = clouds[i];
        if (!reducedMotion) {
          c.x += c.speed * dt;
          if (c.x > width + 40) {
            c.x = -24 * c.scale;
          }
        }
        const pxOffset = (pointer.x - 0.5) * (c.layer + 1) * -6;
        const pyOffset =
          Math.sin(time * 0.8 + c.bobPhase) * 1.4 -
          scrollProgress * (c.layer + 1) * 10;
        drawPixelCloud(ctx, c.x + pxOffset, c.y + pyOffset, c.scale, palette);
      }

      // 6. Distant pixel ridge horizon
      drawHorizon(palette, scrollProgress);

      // 7. Interactive luminous floating pixel sparks
      const mx = pointer.x * width;
      const my = pointer.y * height;

      for (let i = 0; i < sparks.length; i++) {
        const sp = sparks[i];
        if (!reducedMotion) {
          sp.x += sp.vx * dt + Math.sin(time * 1.3 + sp.phase) * 0.14;
          sp.y += sp.vy * dt;

          // Gentle interactive ripple away from cursor
          if (pointer.active) {
            const dx = sp.x - mx;
            const dy = sp.y - my;
            const distSq = dx * dx + dy * dy;
            if (distSq < 900 && distSq > 1) {
              const dist = Math.sqrt(distSq);
              sp.x += (dx / dist) * 26 * dt;
              sp.y += (dy / dist) * 26 * dt;
            }
          }

          if (sp.y < -4) {
            sp.y = height + 4;
            sp.x = Math.random() * width;
          }
          if (sp.x < -4) sp.x = width + 4;
          if (sp.x > width + 4) sp.x = -4;
        }

        const glow = 0.35 + 0.65 * Math.abs(Math.sin(time * 2.2 + sp.phase));
        ctx.globalAlpha = glow * 0.85;
        ctx.fillStyle = sp.color;
        ctx.fillRect(Math.round(sp.x), Math.round(sp.y), sp.size, sp.size);
      }
      ctx.globalAlpha = 1;

      if (!reducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", initScene);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0 pixelated"
    />
  );
}
