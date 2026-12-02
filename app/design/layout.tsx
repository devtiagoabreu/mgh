import { requireVerifiedSession } from "@/lib/auth/session";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Design System — MGH",
  description: "Catálogo interno de componentes e tokens do Design System",
};

export default async function DesignLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  await requireVerifiedSession();
  return <div className="mgh-shell">{children}</div>;
}
