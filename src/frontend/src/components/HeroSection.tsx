import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Leaf, Play } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import { LiveFeedPanel } from "./LiveFeedPanel";

// ─── Geometric canvas — no aria attributes ───────────────────────────────────
function GeometricCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    type Shape = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      rotation: number;
      rotSpeed: number;
      type: "hex" | "circle" | "triangle";
      alpha: number;
      hue: number;
    };

    const rand = (min: number, max: number) =>
      Math.random() * (max - min) + min;

    const shapes: Shape[] = Array.from({ length: 28 }, () => ({
      x: rand(0, 1) * (canvas?.width ?? 1200),
      y: rand(0, 1) * (canvas?.height ?? 800),
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      size: rand(12, 40),
      rotation: rand(0, Math.PI * 2),
      rotSpeed: (Math.random() - 0.5) * 0.008,
      type: (["hex", "circle", "triangle"] as const)[
        Math.floor(Math.random() * 3)
      ],
      alpha: rand(0.06, 0.22),
      hue: Math.random() > 0.5 ? 190 : 150,
    }));

    // Particle dots
    type Dot = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      alpha: number;
    };
    const dots: Dot[] = Array.from({ length: 50 }, () => ({
      x: rand(0, canvas?.width ?? 1200),
      y: rand(0, canvas?.height ?? 800),
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: rand(1, 2.5),
      alpha: rand(0.08, 0.25),
    }));

    const drawHex = (
      c: CanvasRenderingContext2D,
      x: number,
      y: number,
      r: number,
    ) => {
      c.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i - Math.PI / 6;
        const px = x + r * Math.cos(angle);
        const py = y + r * Math.sin(angle);
        if (i === 0) c.moveTo(px, py);
        else c.lineTo(px, py);
      }
      c.closePath();
    };

    const drawTriangle = (
      c: CanvasRenderingContext2D,
      x: number,
      y: number,
      r: number,
    ) => {
      c.beginPath();
      for (let i = 0; i < 3; i++) {
        const angle = ((Math.PI * 2) / 3) * i - Math.PI / 2;
        const px = x + r * Math.cos(angle);
        const py = y + r * Math.sin(angle);
        if (i === 0) c.moveTo(px, py);
        else c.lineTo(px, py);
      }
      c.closePath();
    };

    let raf: number;
    const draw = () => {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw geometric shapes
      for (const s of shapes) {
        s.x += s.vx;
        s.y += s.vy;
        s.rotation += s.rotSpeed;
        if (s.x < -s.size) s.x = canvas.width + s.size;
        else if (s.x > canvas.width + s.size) s.x = -s.size;
        if (s.y < -s.size) s.y = canvas.height + s.size;
        else if (s.y > canvas.height + s.size) s.y = -s.size;

        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.rotate(s.rotation);
        ctx.strokeStyle = `oklch(0.68 0.16 ${s.hue} / ${s.alpha})`;
        ctx.fillStyle = `oklch(0.68 0.16 ${s.hue} / ${s.alpha * 0.25})`;
        ctx.lineWidth = 1.2;

        if (s.type === "hex") {
          drawHex(ctx, 0, 0, s.size);
        } else if (s.type === "circle") {
          ctx.beginPath();
          ctx.arc(0, 0, s.size, 0, Math.PI * 2);
        } else {
          drawTriangle(ctx, 0, 0, s.size);
        }
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // Draw dots
      for (const d of dots) {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0 || d.x > canvas.width) d.vx *= -1;
        if (d.y < 0 || d.y > canvas.height) d.vy *= -1;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `oklch(0.72 0.14 175 / ${d.alpha})`;
        ctx.fill();
      }

      // Connections between dots
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const dx = dots[i].x - dots[j].x;
          const dy = dots[i].y - dots[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 90) {
            ctx.beginPath();
            ctx.moveTo(dots[i].x, dots[i].y);
            ctx.lineTo(dots[j].x, dots[j].y);
            ctx.strokeStyle = `oklch(0.68 0.16 190 / ${0.07 * (1 - dist / 90)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}

// ─── Hero Section ─────────────────────────────────────────────────────────────
export function HeroSection() {
  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="ecosystem"
      className="relative min-h-screen flex items-center pt-16 overflow-hidden"
      data-ocid="hero-section"
    >
      {/* Animated canvas background */}
      <GeometricCanvas />

      {/* Background gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-secondary/20 pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-primary/4 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />

      <div className="relative container max-w-7xl mx-auto px-4 sm:px-6 py-20 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left: Headline + CTA */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <Badge
              variant="outline"
              className="border-primary/40 text-metric-teal text-xs mb-6 font-body px-3 py-1"
              data-ocid="hero-badge"
            >
              <Leaf className="w-3 h-3 mr-1.5" />
              Next-Gen Wearable Ecosystem
            </Badge>

            <h1 className="font-display font-bold leading-none mb-6">
              <span
                className="gradient-primary block"
                style={{ fontSize: "clamp(2.8rem, 6vw, 5.5rem)" }}
              >
                Eco-Sync
              </span>
              <span
                className="text-foreground/90 block mt-1"
                style={{ fontSize: "clamp(1.6rem, 3.5vw, 3rem)" }}
              >
                Harmony in Motion.
              </span>
              <span
                className="text-foreground/70 block"
                style={{ fontSize: "clamp(1.4rem, 3vw, 2.5rem)" }}
              >
                Seamless Ecosystem.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground font-body max-w-lg leading-relaxed mb-9">
              Discover intelligent wearables designed for your active lifestyle
              and a sustainable future. Track, connect, and thrive — all in one
              ecosystem.
            </p>

            <div className="flex flex-wrap gap-3" data-ocid="hero-ctas">
              <Button
                type="button"
                size="lg"
                className="gradient-bg-primary text-primary-foreground font-body font-semibold shadow-glow-teal hover:shadow-glow-green hover:opacity-90 transition-smooth rounded-full px-7"
                data-ocid="hero-explore-btn"
                onClick={scrollToProducts}
              >
                Explore Products
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button
                type="button"
                size="lg"
                variant="outline"
                className="border-border/60 font-body text-muted-foreground hover:text-foreground hover:border-primary/40 transition-smooth rounded-full px-7"
                data-ocid="hero-learn-btn"
                onClick={() =>
                  document
                    .getElementById("sustainability")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                <Play className="w-4 h-4 mr-2" />
                Learn More
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Right: Live Feed Panel */}
        <div className="flex justify-end">
          <LiveFeedPanel />
        </div>
      </div>
    </section>
  );
}
