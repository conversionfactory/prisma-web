"use client"

import { usePathname } from "next/navigation"
import { hero as hipaaHero } from "@/components/hipaa/content"

type Cta = { label: string; href: string }

// Ad landing pages strip the site chrome down: no navigation, and their own
// footer. The header keeps the logo and carries the page's two CTAs instead of
// the nav, so a visitor's only ways forward are the page's own asks.
export const AD_LANDING_ROUTES: Record<string, { primary: Cta; secondary: Cta }> = {
  "/hipaa": { primary: hipaaHero.primaryCta, secondary: hipaaHero.secondaryCta },
}

export function adLanding(pathname: string | null) {
  return pathname ? AD_LANDING_ROUTES[pathname] : undefined
}

export function HideOnAdLanding({ children }: { children: React.ReactNode }) {
  return adLanding(usePathname()) ? null : children
}
