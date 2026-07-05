import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Training Grounds — NARUTO",
  description: "Mini-games from the Hidden Leaf: quiz your shinobi knowledge, duel, and out-eat your rivals at Ichiraku.",
};

export default function GamesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
