"use client";

/**
 * /dashboard/plans redirects to the tiers page.
 * The tiers page has been rewritten with "club plans" language.
 * This redirect keeps the new nav URL working.
 */

import { useEffect } from "react";

export default function PlansRedirect() {
  useEffect(() => {
    window.location.href = "/dashboard/tiers";
  }, []);
  return null;
}
