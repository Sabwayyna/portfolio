"use client";

import { useEffect } from "react";

/** Lifts the black sheet the carousel leaves up while a project loads. */
export default function ClearHandoff() {
  useEffect(() => {
    document.querySelectorAll(".handoff").forEach((el) => el.remove());
  }, []);
  return null;
}
