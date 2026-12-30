"use client";

import { useSyncExternalStore } from "react";

/**
 * Current-year copyright line.
 *
 * Next.js prerendering rejects `new Date()` in component bodies, and the
 * lint rules reject reading it in an effect — so it's read through
 * useSyncExternalStore: a constant during prerender/hydration, the real
 * year on the client.
 */
const PRERENDERED_YEAR = 2026;

function subscribe() {
  return () => {};
}

function getYear() {
  return new Date().getFullYear();
}

function getServerYear() {
  return PRERENDERED_YEAR;
}

export function Copyright() {
  const year = useSyncExternalStore(subscribe, getYear, getServerYear);

  return (
    <p>
      © {year} CateraOS Bangladesh. All rights reserved.
    </p>
  );
}
