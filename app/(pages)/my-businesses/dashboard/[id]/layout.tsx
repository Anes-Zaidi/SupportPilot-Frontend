"use client";
import { ReactNode } from "react";
import BusinessOwnershipGuard from "@/app/lib/business/BusinessOwnershipGuard";

export default function BusinessDashboardSectionLayout({ children }: { children: ReactNode }) {
  return <BusinessOwnershipGuard>{children}</BusinessOwnershipGuard>;
}


