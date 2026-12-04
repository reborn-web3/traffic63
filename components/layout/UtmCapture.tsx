"use client";

import { useEffect } from "react";
import { captureFirstVisit } from "@/lib/lead";

/** Запоминает UTM-метки и referrer при первом заходе. Подключён в app/layout.tsx. */
export default function UtmCapture() {
  useEffect(() => {
    captureFirstVisit();
  }, []);
  return null;
}
