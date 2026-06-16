/* ============================================================
   DUNGEON TEMPLATE – Backtesting Data Section
   Style: 6 years of backtesting data with symmetric sizing and hover zoom
   ============================================================ */

import { useState } from "react";
import AnimatedCounter from "./AnimatedCounter";

interface BacktestData {
  id: number;
  year: string;
  description: string;
  image: string;
}

const backtestData: BacktestData[] = [
  { id: 1, year: "2025", description: "Most recent completed year", image: "/manus-storage/backtesting-2025_722d9d52.png" },
  { id: 2, year: "2024", description: "Highest-performing year to date", image: "/manus-storage/backtesting-2024_b06f6857.png" },
  { id: 3, year: "2023", description: "Consistent market performance", image: "/manus-storage/backtesting-2023_60efa718.png" },
  { id: 4, year: "2022", description: "High-volatility validation", image: "/manus-storage/backtesting-2022_f78c26bf.png" },
  { id: 5, year: "2021", description: "Trending market conditions", image: "/manus-storage/backtesting-2021_0d53b866.png" },
  { id: 6, year: "2020", description: "Extreme volatility stress test", image: "/manus-storage/backtesting-2020_d00034bd.png" },
];

export default function BacktestingSection() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <>
    <section
      id="backtesting"
      className="py-24"
      style={{
        background: "#080808",
        borderTop: "1px solid rgba(57, 255, 20, 0.08)",
      }}
    >
      <div className="container">
        {/* Header */}
        <div className="text-center mb-14">
          <p
            className="text-xs uppercase tracking-widest mb-3"
            style={{ color: "#39ff14", fontFamily: "'DM Sans', sans-serif" }}
          >
            — Proven Track Record
          </p>
          <h2
            className="display-heading"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", color: "#f0f0f0" }}
          >
            <AnimatedCounter end={6} duration={1500} suffix="+" /> YEARS OF <span className="neon-text">BACKTESTING</span>
          </h2>
          <p
            className="mt-4 max-w-2xl mx-auto text-sm text-center"
            style={{ color: "#666", fontFamily: "'DM Sans', sans-serif" }}
          >
            Explore 6+ years of V-Shape backtesting data across different market conditions and environments.
          </p>
        </div>

        {/* Backtesting Grid - 1 column mobile, 2 columns tablet, 3 columns desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-12">
          {backtestData.map((item) => (
            <div
              key={item.id}
              className="rounded-sm overflow-hidden"
              style={{
                background: "#111111",
                border: "1px solid rgba(57, 255, 20, 0.15)",
              }}
            >
              {/* Image area - symmetric with fixed aspect ratio */}
              <div
                className="relative w-full cursor-pointer"
                style={{
                  aspectRatio: "1 / 1",
                  overflow: "hidden",
                  backgroundColor: "#0a0a0a",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => setSelectedImage(item.image)}
              >
                <img
                  src={item.image}
                  alt={`${item.year} backtesting results`}
                  className="w-full object-contain"
                  style={{
                    display: "block",
                    transition: "transform 0.3s cubic-bezier(0.23, 1, 0.32, 1)",
                    transform: hoveredId === item.id ? "scale(1.08)" : "scale(1)",
                    maxHeight: "100%",
                  }}
                />
              </div>

              {/* Info */}
              <div className="p-4 text-center">
                <h3
                  className="display-heading text-2xl mb-1"
                  style={{ color: "#39ff14" }}
                >
                  {item.year}
                </h3>
                <p
                  className="text-xs"
                  style={{ color: "#666", fontFamily: "'DM Sans', sans-serif" }}
                >
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Discord Button */}
        <div className="flex justify-center mt-12">
          <a
            href="https://discord.gg/XDXCKTFsgd"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-neon-solid rounded-sm px-8 py-3 flex items-center justify-center gap-2 text-center"
            style={{
              color: "white",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.95rem",
              fontWeight: "500",
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
              <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057.1 18.082.114 18.105.133 18.12a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/>
            </svg>
            View All 600+ Trades
          </a>
        </div>
      </div>
    </section>

    {/* Image Modal */}
    {selectedImage && (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
        onClick={() => setSelectedImage(null)}
      >
        <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
          <img
            src={selectedImage}
            alt="Backtesting chart"
            className="w-full h-auto rounded-lg"
          />
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 text-white text-2xl hover:text-red-500 transition"
          >
            ×
          </button>
        </div>
      </div>
    )}
    </>
  );
}
