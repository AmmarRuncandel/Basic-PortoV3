"use client";

import { useEffect } from "react";

/** Membersihkan data Supabase yang disimpan versi lama situs di browser pengunjung. */
export function ClearLegacyCache() {
  useEffect(() => {
    try {
      localStorage.removeItem("projects");
      localStorage.removeItem("certificates");
    } catch {
      // Penyimpanan diblokir browser: tidak ada yang perlu dibersihkan.
    }
  }, []);
  return null;
}
