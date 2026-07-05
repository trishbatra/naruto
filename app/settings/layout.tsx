import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Settings — NARUTO",
  description: "Tune your shrine — animations, ambience and more.",
};

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
