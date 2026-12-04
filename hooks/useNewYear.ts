"use client";

import { useSyncExternalStore } from "react";
import { isNewYearSeason } from "@/lib/seasonal";

const subscribe = () => () => {};
const getSnapshot = () => isNewYearSeason(new Date(), window.location.search);
// Off on the server and during hydration, so the markup always matches.
const getServerSnapshot = () => false;

/** True while the New Year decor season is on (see lib/seasonal.ts). */
export const useNewYear = () => useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
