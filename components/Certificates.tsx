"use client";

import { useRef, useState } from "react";
import { certificates, type Certificate } from "@/data/profile";

export function Certificates() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<Certificate | null>(null);

  return (
    <>
      <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
        {certificates.map((c) => (
          <li key={c.title} className="border-l-3 border-route pl-5">
            <h3 className="text-xl font-semibold">{c.title}</h3>
            <p className="text-muted">{[c.issuer, c.year].filter(Boolean).join(", ")}</p>
            {c.note && <p>{c.note}</p>}
            {c.image && (
              <button
                type="button"
                className="link mt-1 min-h-11"
                aria-label={`Lihat sertifikat: ${c.title}`}
                onClick={() => {
                  setCurrent(c);
                  dialog.current?.showModal();
                }}
              >
                Lihat sertifikat
              </button>
            )}
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        aria-label={current?.title}
        onClick={(event) => event.target === dialog.current && dialog.current.close()}
        className="m-auto w-[min(56rem,92vw)] rounded-2xl bg-paper p-4 text-ink"
      >
        {current?.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={current.image} alt={`${current.title}, ${current.issuer}`} className="w-full rounded-lg" />
        )}
        <div className="mt-3 flex items-center justify-between gap-4">
          <p className="font-semibold">{current?.title}</p>
          <button type="button" className="btn btn-solid" onClick={() => dialog.current?.close()}>
            Tutup
          </button>
        </div>
      </dialog>
    </>
  );
}
