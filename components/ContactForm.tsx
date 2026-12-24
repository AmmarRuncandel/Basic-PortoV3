"use client";

import { Send } from "lucide-react";
import { useState } from "react";
import { profile } from "@/data/profile";

type Status = "idle" | "sending" | "sent" | "failed";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [mailto, setMailto] = useState("");

  async function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setMailto(
      `mailto:${profile.email}?subject=${encodeURIComponent(`Pesan dari ${data.get("name")}`)}` +
        `&body=${encodeURIComponent(String(data.get("message")))}`,
    );
    setStatus("sending");
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
        // Tanpa batas ini, layanan yang diam membuat tombol macet di "Mengirim…".
        signal: AbortSignal.timeout(20000),
      });
      const result = await response.json();
      if (!response.ok || String(result.success) !== "true") throw new Error("rejected");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <form onSubmit={send} className="grid gap-4 rounded-2xl bg-shoal p-6 text-ink sm:p-8">
      <input type="hidden" name="_subject" value="Pesan baru dari portofolio" />
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <label>
        <span className="mb-1 block font-semibold">Nama</span>
        <input name="name" required autoComplete="name" className="field" />
      </label>
      <label>
        <span className="mb-1 block font-semibold">Email</span>
        <input name="email" type="email" required autoComplete="email" className="field" />
      </label>
      <label>
        <span className="mb-1 block font-semibold">Pesan</span>
        <textarea name="message" required rows={5} className="field resize-y" />
      </label>
      <button type="submit" disabled={status === "sending"} className="btn btn-solid justify-self-start">
        <Send className="icon" aria-hidden="true" />
        {status === "sending" ? "Mengirim…" : "Kirim pesan"}
      </button>
      <p role="status" className="min-h-6">
        {status === "sent" && "Pesan terkirim. Saya akan membalas lewat email."}
        {status === "failed" && (
          <>
            Pesan belum terkirim.{" "}
            <a className="link" href={mailto}>
              Kirim lewat aplikasi email
            </a>{" "}
            tanpa mengetik ulang, atau coba lagi.
          </>
        )}
      </p>
    </form>
  );
}
