"use client";
import { useEffect } from "react";
import { polyfillCountryFlagEmojis } from "country-flag-emoji-polyfill";
export default function Flamujt() {
  useEffect(() => { polyfillCountryFlagEmojis(); }, []);
  return null;
}
