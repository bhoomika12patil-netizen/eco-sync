import { useEffect, useState } from "react";
import type { LiveMetrics } from "../types/product";

export function useLiveMetrics(): LiveMetrics {
  const [metrics, setMetrics] = useState<LiveMetrics>({
    battery: 88,
    wifiConnected: true,
    carbonLevel: "LOW",
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics((prev) => ({
        battery: Math.max(
          60,
          Math.min(100, prev.battery + (Math.random() > 0.5 ? 1 : -1)),
        ),
        wifiConnected: Math.random() > 0.05,
        carbonLevel: prev.carbonLevel,
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return metrics;
}
