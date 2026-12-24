import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PrintButton } from "@/components/PrintButton";
import { certificates, journey, languages, profile, siteUrl, socials } from "@/data/profile";
import { detailed, otherTools, skillGroups } from "@/data/projects";

export const metadata: Metadata = {
  title: "CV",
  description: `CV ${profile.fullName}, ${profile.role}.`,
};

const picks = ["desa-nanggewer", "iconfest", "smartbus", "pcexpert", "kompresi-terdistribusi"];
const bare = (url: string) => url.replace(/^https:\/\/(www\.)?/, "");

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8 grid gap-x-8 gap-y-3 border-t border-ink/25 pt-4 sm:grid-cols-[9rem_1fr] print:mt-3 print:grid-cols-[8rem_1fr] print:pt-2">
      <h2 className="font-sans text-base font-semibold text-route">{title}</h2>
      <div className="space-y-4 print:space-y-2">{children}</div>
    </section>
  );
}

export default function CvPage() {
  return (
    <>
      <Header />
      <main id="isi" className="bg-shoal px-4 py-10 print:bg-white print:p-0">
        <div className="mx-auto mb-5 flex max-w-[54rem] justify-end print:hidden">
          <PrintButton />
        </div>
        <article className="mx-auto max-w-[54rem] rounded-2xl bg-paper p-7 leading-normal sm:p-12 print:leading-[1.38] print:max-w-none print:rounded-none print:bg-white print:p-0">
          <h1 className="text-4xl sm:text-5xl">{profile.fullName}</h1>
          <p className="mt-2 text-lg font-semibold">{profile.role}</p>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-[0.95rem]">
            <li>{profile.location}</li>
            <li>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>
              <a href={profile.whatsapp}>{profile.phone}</a>
            </li>
            {[socials[0].href, socials[1].href, siteUrl].map((url) => (
              <li key={url} className="break-all">
                <a href={url}>{bare(url)}</a>
              </li>
            ))}
          </ul>

          <Block title="Profil">
            <p>{profile.summary}</p>
          </Block>
          <Block title="Pengalaman dan pendidikan">
            {journey.map((j) => (
              <div key={j.title} className="break-inside-avoid">
                <h3 className="font-semibold">
                  {j.title}, {j.place} <span className="font-normal text-muted">({j.period})</span>
                </h3>
                <p>{j.detail}</p>
              </div>
            ))}
          </Block>
          <Block title="Proyek">
            {detailed
              .filter((p) => picks.includes(p.slug))
              .map((p) => (
                <div key={p.slug} className="break-inside-avoid">
                  <h3 className="font-semibold">{p.name}</h3>
                  <p>{p.summary}</p>
                  <p className="text-muted">
                    {p.stack.join(", ")}.{" "}
                    <a href={p.demo ?? p.repo} className="break-all">
                      {bare((p.demo ?? p.repo)!)}
                    </a>
                  </p>
                </div>
              ))}
          </Block>
          <Block title="Keahlian">
            <ul className="space-y-1">
              {skillGroups.map((g) => (
                <li key={g.name}>
                  <span className="font-semibold">{g.name}:</span> {g.items.join(", ")}
                </li>
              ))}
              <li>
                <span className="font-semibold">Lainnya:</span> {otherTools.join(", ")}
              </li>
            </ul>
          </Block>
          <Block title="Sertifikat dan penghargaan">
            <ul className="space-y-1">
              {certificates.map((c) => (
                <li key={c.title}>{[c.title, c.issuer, c.year, c.note].filter(Boolean).join(", ")}</li>
              ))}
            </ul>
          </Block>
          <Block title="Bahasa">
            <p>{languages.join(", ")}</p>
          </Block>
        </article>
      </main>
      <Footer />
    </>
  );
}
