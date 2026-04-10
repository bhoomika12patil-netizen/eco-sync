import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Leaf } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { AuthModal } from "../components/AuthModal";
import { HeroSection } from "../components/HeroSection";
import { ProductsSection } from "../components/ProductsSection";
import { useAuth } from "../hooks/useAuth";

// ─── Home page ────────────────────────────────────────────────────────────────
export default function Home() {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const { isAuthenticated, isLoggingIn, login } = useAuth();

  const openLoginModal = () => setAuthModalOpen(true);

  // Auto-close auth modal after successful login
  useEffect(() => {
    if (isAuthenticated && authModalOpen) {
      setAuthModalOpen(false);
    }
  }, [isAuthenticated, authModalOpen]);

  return (
    <>
      {/* Hero */}
      <HeroSection />

      {/* Products Section */}
      <ProductsSection onRequireAuth={openLoginModal} />

      {/* Sustainability Section */}
      <section id="sustainability" className="py-20 bg-background">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <Badge
              variant="outline"
              className="border-accent/40 text-metric-green mb-4 font-body"
            >
              <Leaf className="w-3 h-3 mr-1" />
              Built for the Planet
            </Badge>
            <h2 className="font-display font-bold text-4xl sm:text-5xl mb-4">
              <span className="gradient-primary">Sustainable</span> by Design
            </h2>
            <p className="text-muted-foreground font-body max-w-xl mx-auto">
              Every Eco-Sync product is engineered with renewable materials,
              carbon-neutral manufacturing, and end-of-life recycling programs.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {
                icon: "🌱",
                title: "Recycled Materials",
                desc: "80% recycled ocean plastic and bamboo composites in every device.",
                color: "text-metric-green",
              },
              {
                icon: "⚡",
                title: "Solar Charging",
                desc: "Our Alpha line charges passively from ambient light — no cable needed.",
                color: "text-metric-teal",
              },
              {
                icon: "🔄",
                title: "Zero Waste",
                desc: "Full take-back program. We recycle 100% of returned devices.",
                color: "text-metric-amber",
              },
            ].map((feat, i) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-card border border-border rounded-xl p-6 shadow-elevated hover:shadow-glow-green transition-smooth"
              >
                <span className="text-3xl mb-4 block">{feat.icon}</span>
                <h3
                  className={`font-display font-semibold text-lg mb-2 ${feat.color}`}
                >
                  {feat.title}
                </h3>
                <p className="text-sm text-muted-foreground font-body leading-relaxed">
                  {feat.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Community CTA */}
      <section id="community" className="py-20 bg-muted/10">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-card border border-border rounded-2xl p-10 sm:p-14 text-center shadow-glow-teal relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 pointer-events-none" />
            <Badge
              variant="outline"
              className="border-primary/40 text-metric-teal mb-6 font-body"
            >
              250K+ Active Users
            </Badge>
            <h2 className="font-display font-bold text-4xl sm:text-5xl mb-4 relative">
              Join the <span className="gradient-primary">Eco-Sync</span>{" "}
              Movement
            </h2>
            <p className="text-muted-foreground font-body max-w-lg mx-auto mb-8 relative">
              Connect with thousands of sustainability-minded individuals. Share
              goals, track progress, and make a collective impact.
            </p>
            <div className="flex flex-wrap gap-3 justify-center relative">
              <Button
                type="button"
                size="lg"
                onClick={openLoginModal}
                className="gradient-bg-primary text-primary-foreground font-body font-semibold shadow-glow-teal hover:opacity-90 transition-smooth"
                data-ocid="community-join-btn"
              >
                Join Community
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button
                type="button"
                size="lg"
                variant="outline"
                onClick={() =>
                  document
                    .getElementById("products")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="border-border font-body text-muted-foreground hover:border-primary/40 hover:text-foreground transition-smooth"
                data-ocid="community-learn-btn"
              >
                Learn More
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Auth modal (page-level — for like actions) */}
      <AuthModal
        open={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onLogin={login}
        isLoggingIn={isLoggingIn}
      />
    </>
  );
}
