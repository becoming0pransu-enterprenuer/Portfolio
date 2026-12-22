"use client";

import { Activity, Bike, Bluetooth, Database, MapPin, Shield, Terminal } from "lucide-react";

export function ProjectMockup({ type }: { type: "moveon" | "kavach" | "datascience" }) {
  if (type === "moveon") {
    return (
      <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-xl border border-ink-8 bg-[#121212] p-5 md:p-7">
        {/* Subtle route grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(240,237,232,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(240,237,232,0.08) 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full opacity-20 blur-3xl"
          style={{ background: "#ff5a1f" }}
        />

        <div className="relative z-10 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-ink-40">
          <span className="inline-flex items-center gap-2 text-cream">
            <Bike className="h-3.5 w-3.5 text-ember" />
            MoveON · Rider Flow
          </span>
          <span className="shrink-0 whitespace-nowrap rounded-full border border-ink-15 bg-black/50 px-2.5 py-0.5 text-[10px]">
            Illustrative Preview
          </span>
        </div>

        {/* Route SVG */}
        <svg viewBox="0 0 420 120" className="relative z-10 my-2 h-24 w-full md:h-28" aria-hidden="true">
          <path
            d="M36 92 C 110 92, 140 28, 220 44 S 320 74, 384 28"
            fill="none"
            stroke="rgba(240,237,232,0.18)"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          <path
            d="M36 92 C 110 92, 140 28, 220 44 S 320 74, 384 28"
            fill="none"
            stroke="#ff5a1f"
            strokeWidth="2.5"
          />
          <circle cx="36" cy="92" r="7" fill="#0a0a0a" stroke="#f0ede8" strokeWidth="2.5" />
          <circle cx="384" cy="28" r="7" fill="#ff5a1f" />
          <circle cx="220" cy="44" r="4" fill="#f0ede8" />
        </svg>

        <div className="relative z-10 grid grid-cols-3 gap-3 border-t border-ink-8 pt-4 font-mono text-[11px]">
          <div className="rounded-lg border border-ink-8 bg-black/40 p-2.5">
            <div className="flex items-center gap-1.5 text-ink-40">
              <MapPin className="h-3 w-3 text-ember" />
              <span>Corridor</span>
            </div>
            <p className="mt-1 text-cream">Kalyan → MMR</p>
          </div>
          <div className="rounded-lg border border-ink-8 bg-black/40 p-2.5">
            <p className="text-ink-40">Client</p>
            <p className="mt-1 text-cream">Flutter / Dart</p>
          </div>
          <div className="rounded-lg border border-ink-8 bg-black/40 p-2.5">
            <p className="text-ink-40">Backend</p>
            <p className="mt-1 text-cream">Supabase</p>
          </div>
        </div>
      </div>
    );
  }

  if (type === "kavach") {
    return (
      <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-xl border border-ink-8 bg-[#121212] p-5 md:p-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-16 -bottom-16 h-56 w-56 rounded-full opacity-18 blur-3xl"
          style={{ background: "#ff5a1f" }}
        />

        <div className="relative z-10 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-ink-40">
          <span className="inline-flex items-center gap-2 text-cream">
            <Shield className="h-3.5 w-3.5 text-ember" />
            Project Kavach · Helmet Node
          </span>
          <span className="shrink-0 whitespace-nowrap rounded-full border border-ink-15 bg-black/50 px-2.5 py-0.5 text-[10px]">
            Illustrative Preview
          </span>
        </div>

        <div className="relative z-10 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-ink-8 bg-black/45 p-4">
            <div className="flex items-center justify-between font-mono text-[11px] text-ink-40">
              <span>Telemetry Stream</span>
              <Activity className="h-3.5 w-3.5 text-ember" />
            </div>
            <svg viewBox="0 0 180 48" className="mt-3 h-10 w-full" aria-hidden="true">
              <polyline
                fill="none"
                stroke="#ff5a1f"
                strokeWidth="2"
                points="0,28 24,28 36,10 48,40 60,24 84,24 96,14 108,36 122,26 150,26 162,18 180,26"
              />
            </svg>
          </div>
          <div className="grid grid-cols-2 gap-3 font-mono text-[11px]">
            <div className="rounded-lg border border-ink-8 bg-black/45 p-3">
              <p className="text-ink-40">MCU</p>
              <p className="mt-1.5 text-sm text-cream">ESP32</p>
            </div>
            <div className="rounded-lg border border-ink-8 bg-black/45 p-3">
              <p className="flex items-center gap-1 text-ink-40">
                <Bluetooth className="h-3 w-3 text-ember" />
                Link
              </p>
              <p className="mt-1.5 text-sm text-cream">BLE</p>
            </div>
            <div className="rounded-lg border border-ink-8 bg-black/45 p-3">
              <p className="text-ink-40">Safety</p>
              <p className="mt-1.5 text-cream">SOS Assist</p>
            </div>
            <div className="rounded-lg border border-ink-8 bg-black/45 p-3">
              <p className="text-ink-40">Sensors</p>
              <p className="mt-1.5 text-cream">Motion / IMU</p>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-ink-8 pt-3 font-mono text-[10px] uppercase tracking-widest text-ink-25">
          <span>Prototype Concept · Two-Wheeler Safety</span>
          <span className="text-ember">● Hardware R&amp;D</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-xl border border-ink-8 bg-[#121212] p-5 md:p-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-48 w-48 rounded-full opacity-15 blur-3xl"
        style={{ background: "#f0ede8" }}
      />

      <div className="relative z-10 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-ink-40">
        <span className="inline-flex items-center gap-2 text-cream">
          <Terminal className="h-3.5 w-3.5 text-ember" />
          analysis.ipynb · Exploratory Lab
        </span>
        <span className="rounded-full border border-ink-15 bg-black/50 px-2.5 py-0.5 text-[10px]">
          Illustrative Preview
        </span>
      </div>

      <div className="relative z-10 grid gap-4 sm:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-lg border border-ink-8 bg-black/55 p-3.5 font-mono text-[11px] leading-relaxed text-ink-60">
          <p className="text-ember">SELECT</p>
          <p className="pl-3 text-cream">category, COUNT(*) AS rows</p>
          <p className="text-ember">FROM <span className="text-cream">dataset_clean</span></p>
          <p className="text-ember">GROUP BY <span className="text-cream">category</span></p>
          <p className="text-ember">ORDER BY <span className="text-cream">rows DESC</span>;</p>
        </div>

        <div className="flex flex-col justify-end rounded-lg border border-ink-8 bg-black/45 p-3.5">
          <div className="flex items-end justify-between gap-2 h-16">
            {[38, 62, 48, 86, 70].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-sm"
                style={{
                  height: `${h}%`,
                  background: i === 3 ? "#ff5a1f" : "rgba(240,237,232,0.22)",
                }}
              />
            ))}
          </div>
          <p className="mt-2 flex items-center gap-1.5 font-mono text-[10px] text-ink-40">
            <Database className="h-3 w-3 text-ember" />
            Pandas · SQL · ML
          </p>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-ink-8 pt-3 font-mono text-[10px] uppercase tracking-widest text-ink-25">
        <span>Data Cleaning · EDA · Modeling</span>
        <span>Python 3</span>
      </div>
    </div>
  );
}
