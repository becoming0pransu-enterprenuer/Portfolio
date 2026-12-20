"use client";

import dynamic from "next/dynamic";

const CatCompanion = dynamic(
  () => import("@/components/CatCompanion").then((mod) => mod.CatCompanion),
  { ssr: false }
);

/** Lazy client-only wrapper for the interactive cat companion. */
export function CatCompanionLoader() {
  return <CatCompanion />;
}
