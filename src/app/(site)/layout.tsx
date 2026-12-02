import type { ReactNode } from "react";

import { Navbar } from "@/components/layout/navbar";

export default function SiteLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}
