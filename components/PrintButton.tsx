"use client";

import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button type="button" className="btn btn-solid" onClick={() => window.print()}>
      <Printer className="icon" aria-hidden="true" />
      Cetak atau simpan PDF
    </button>
  );
}
