import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Leaf, Loader2, Phone, Shield, Zap } from "lucide-react";
import { motion } from "motion/react";

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  onLogin: () => void;
  isLoggingIn: boolean;
}

const LOGIN_OPTIONS = [
  {
    id: "facebook",
    label: "Continue with Facebook",
    icon: () => (
      <svg
        viewBox="0 0 24 24"
        className="w-5 h-5"
        fill="#1877F2"
        role="img"
        aria-label="Facebook logo"
      >
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
    style: {
      background: "#1877F2",
      color: "#ffffff",
      border: "1px solid #1877F2",
      hoverBg: "#0d6dda",
    },
    className:
      "w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-200 hover:brightness-110 active:scale-[0.98]",
    inlineStyle: {
      background: "#1877F2",
      color: "#ffffff",
      border: "1px solid #1877F2",
    },
  },
  {
    id: "google",
    label: "Continue with Google",
    icon: () => (
      <svg
        viewBox="0 0 24 24"
        className="w-5 h-5"
        role="img"
        aria-label="Google logo"
      >
        <path
          fill="#4285F4"
          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        />
        <path
          fill="#34A853"
          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        />
        <path
          fill="#FBBC05"
          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        />
        <path
          fill="#EA4335"
          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        />
      </svg>
    ),
    className:
      "w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-200 hover:brightness-95 active:scale-[0.98] border",
    inlineStyle: {
      background: "#ffffff",
      color: "#1f1f1f",
      border: "1px solid #dadce0",
    },
  },
  {
    id: "phone",
    label: "Continue with Phone",
    icon: () => <Phone className="w-5 h-5" />,
    className:
      "w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-200 hover:brightness-110 active:scale-[0.98]",
    inlineStyle: {
      background: "oklch(0.62 0.14 150)",
      color: "oklch(0.145 0.016 150)",
      border: "1px solid oklch(0.62 0.14 150)",
    },
  },
];

export function AuthModal({
  open,
  onClose,
  onLogin,
  isLoggingIn,
}: AuthModalProps) {
  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        className="sm:max-w-sm bg-card border-border"
        data-ocid="auth-modal"
      >
        <DialogHeader className="text-center pb-2">
          {/* Brand mark */}
          <div className="flex justify-center mb-3">
            <div className="w-12 h-12 rounded-2xl gradient-bg-primary flex items-center justify-center shadow-glow-teal">
              <Leaf className="w-6 h-6 text-primary-foreground" />
            </div>
          </div>
          <DialogTitle className="font-display text-xl font-bold text-foreground">
            Join Eco-Sync
          </DialogTitle>
          <DialogDescription className="text-muted-foreground text-sm mt-1">
            Sign in to like products, track sustainability, and personalize your
            experience.
          </DialogDescription>
        </DialogHeader>

        {/* Login options */}
        <div className="flex flex-col gap-3 pt-2">
          {isLoggingIn ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center py-8 gap-3"
              data-ocid="auth-loading"
            >
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
              <p className="text-sm text-muted-foreground font-body">
                Opening Internet Identity…
              </p>
            </motion.div>
          ) : (
            <>
              {LOGIN_OPTIONS.map((opt, i) => (
                <motion.button
                  key={opt.id}
                  type="button"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  onClick={onLogin}
                  className={opt.className}
                  style={opt.inlineStyle}
                  data-ocid={`login-btn-${opt.id}`}
                  aria-label={opt.label}
                >
                  <opt.icon />
                  <span className="flex-1 text-left">{opt.label}</span>
                </motion.button>
              ))}
            </>
          )}
        </div>

        {/* Trust note */}
        {!isLoggingIn && (
          <div className="flex items-start gap-2 mt-2 p-3 rounded-xl bg-muted/30 border border-border">
            <Shield className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <p className="text-xs text-muted-foreground leading-relaxed">
              All sign-in options use{" "}
              <span className="text-foreground font-semibold">
                Internet Identity
              </span>{" "}
              — secure, private, and self-custodied. No passwords stored.
            </p>
          </div>
        )}

        {/* Guest option */}
        {!isLoggingIn && (
          <Button
            variant="ghost"
            className="w-full text-muted-foreground hover:text-foreground text-sm"
            onClick={onClose}
            data-ocid="auth-skip-btn"
          >
            <Zap className="w-3.5 h-3.5 mr-1.5" />
            Browse as guest
          </Button>
        )}
      </DialogContent>
    </Dialog>
  );
}
