"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function RegionalCopy({
  australia,
  children,
}: {
  australia: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const isAustralia = pathname === "/au" || pathname.startsWith("/au/");
  return <>{isAustralia ? australia : children}</>;
}
