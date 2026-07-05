import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Parade Studio — NARUTO",
  description:
    "Summon your own personalised pixel parade. Pick your cast, set the scene, and let the shinobi walk and speak just for you.",
};

export default function ParadeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
