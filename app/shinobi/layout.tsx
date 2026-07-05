import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shinobi Archive — NARUTO",
  description: "Every shinobi in the archive, hand-drawn in pixels.",
};

export default function ShinobiLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
