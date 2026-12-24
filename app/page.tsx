import { ArrowDown, ArrowUpRight, CodeXml, Globe, Laptop, Mail, Smartphone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Certificates } from "@/components/Certificates";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { IslandMap } from "@/components/IslandMap";
import { ProjectIndex } from "@/components/ProjectIndex";
import { Typewriter } from "@/components/Typewriter";
import { facts, journey, profile, services, socials, workstation } from "@/data/profile";
import { featured, type Project } from "@/data/projects";

const builds = ["aplikasi web", "aplikasi mobile", "sistem pakar", "visualisasi 3D"] as const;

const serviceIcons = { system: CodeXml, mobile: Smartphone, web: Globe };

/** Lebar kolom tiap proyek pilihan; yang pertama tampil penuh. */
const spans = ["lg:col-span-12", "lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7", "lg:col-span-12"];

function FeaturedProject({ project, index }: { project: Project; index: number }) {
  const full = spans[index] === "lg:col-span-12";
  return (
    <article
      className={`${spans[index]} ${full ? `lg:flex lg:items-center lg:gap-12 ${index ? "lg:flex-row-reverse" : ""}` : ""}`}
    >
      <Link
        href={`/proyek/${project.slug}`}
        tabIndex={-1}
        aria-hidden="true"
        className={`unfold group block overflow-hidden rounded-2xl bg-shoal ${full ? "lg:w-[64%] lg:shrink-0" : ""}`}
      >
        <Image
          src={project.image!}
          alt=""
          width={1440}
          height={900}
          className={`w-full object-cover object-left-top transition-transform duration-700 group-hover:scale-[1.03] ${full ? "aspect-16/10" : "aspect-16/10 lg:aspect-auto lg:h-96"}`}
        />
      </Link>
      <div className="mt-5">
        <h3 className="text-2xl font-semibold sm:text-3xl">
          <Link href={`/proyek/${project.slug}`} className="transition-colors hover:text-route">
            {project.name}
          </Link>
        </h3>
        <p className="mt-2 max-w-[56ch]">{project.summary}</p>
        <p className="mt-2 text-[0.95rem] text-muted">{project.stack.join(", ")}</p>
        <p className="mt-3 flex gap-6">
          <Link href={`/proyek/${project.slug}`} className="link" aria-label={`Detail proyek ${project.name}`}>
            Detail proyek
          </Link>
          <a href={project.demo} target="_blank" rel="noopener" className="link" aria-label={`Buka situs ${project.name}`}>
            Buka situs <ArrowUpRight className="icon inline" aria-hidden="true" />
          </a>
        </p>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main id="isi">
        <section className="relative h-[53rem] max-[374px]:h-[58rem] overflow-hidden bg-water lg:h-[max(38rem,calc(100svh-4rem))]">
          <IslandMap />
          <div className="shell pointer-events-none relative pt-10 lg:flex lg:h-full lg:flex-col lg:justify-center lg:pb-16 lg:pt-0">
            <h1 className="text-[clamp(3.25rem,8.2vw,7.75rem)] leading-[0.92]">
              Ammar <br />
              Luthfi <br />
              Azzufar
            </h1>
            <p className="mt-5 text-xl font-semibold sm:text-2xl">
              Saya membangun <Typewriter words={builds} />
            </p>
            <p className="mt-3 max-w-[44ch]">
              Full-stack developer dan mahasiswa Informatika Universitas Siliwangi, dari situs resmi desa sampai
              pendaftaran kompetisi nasional.
            </p>
            <div className="pointer-events-auto mt-6 flex w-fit flex-wrap gap-3">
              <a href="#proyek" className="btn btn-solid">
                <ArrowDown className="icon" aria-hidden="true" />
                Lihat proyek
              </a>
              <a href="#kontak" className="btn btn-quiet">
                <Mail className="icon" aria-hidden="true" />
                Hubungi saya
              </a>
            </div>
          </div>
        </section>

        <section aria-label="Ringkasan" className="bg-linear-to-b from-water to-paper">
          <dl className="shell grid gap-x-10 gap-y-6 pb-16 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((f) => (
              <div key={f.term}>
                <dt className="text-muted">{f.term}</dt>
                <dd className="mt-1 text-lg font-semibold leading-snug">{f.detail}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="proyek" className="shell pb-20 pt-10 lg:pb-28 lg:pt-14">
          <h2 className="section-title">Proyek pilihan</h2>
          <p className="mt-4 max-w-[56ch] text-lg">Enam proyek yang bisa langsung dicoba di browser.</p>
          <div className="mt-12 grid gap-x-10 gap-y-16 lg:grid-cols-12 lg:gap-y-20">
            {featured.map((p, i) => (
              <FeaturedProject key={p.slug} project={p} index={i} />
            ))}
          </div>
        </section>

        <section className="shell pb-20 lg:pb-28">
          <h2 className="section-title">Yang saya kerjakan</h2>
          <ul className="mt-10 grid gap-10 md:grid-cols-3">
            {services.map((s) => {
              const Icon = serviceIcons[s.id];
              return (
                <li key={s.id}>
                  <Icon className="size-8 text-route" strokeWidth={1.5} aria-hidden="true" />
                  <h3 className="mt-4 text-xl font-semibold">{s.title}</h3>
                  <p className="mt-2 max-w-[44ch]">{s.detail}</p>
                </li>
              );
            })}
          </ul>
        </section>

        <section id="keahlian" className="bg-shoal py-20 lg:py-28">
          <div className="shell">
            <h2 className="section-title">Keahlian dan buktinya</h2>
            <p className="mb-12 mt-4 max-w-[56ch] text-lg">
              Pilih satu teknologi untuk melihat proyek yang memakainya. Angkanya adalah jumlah proyek.
            </p>
            <ProjectIndex />
          </div>
        </section>

        <section id="perjalanan" className="shell grid gap-10 py-20 lg:grid-cols-[21rem_1fr] lg:gap-20 lg:py-28">
          <h2 className="section-title">Perjalanan</h2>
          <ol>
            {journey.map((j) => (
              <li
                key={j.title}
                className="relative grid gap-x-8 border-l-3 border-route pb-10 pl-8 last:pb-0 sm:grid-cols-[10rem_1fr]"
              >
                <span className="absolute -left-[0.6rem] top-1 size-4 rounded-full border-3 border-route bg-paper" />
                <p className="tabular-nums text-muted">{j.period}</p>
                <div>
                  <h3 className="text-xl font-semibold">{j.title}</h3>
                  <p className="text-muted">{j.place}</p>
                  <p className="mt-1 max-w-[56ch]">{j.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="sertifikat" className="shell grid gap-10 pb-20 lg:grid-cols-[21rem_1fr] lg:gap-20 lg:pb-28">
          <h2 className="section-title">Sertifikat</h2>
          <Certificates />
        </section>

        <section className="shell grid gap-6 pb-20 lg:grid-cols-[21rem_1fr] lg:gap-20 lg:pb-28">
          <h2 className="section-title">Perangkat kerja</h2>
          <div>
            <h3 className="flex items-center gap-3 text-xl font-semibold">
              <Laptop className="size-7 text-route" strokeWidth={1.5} aria-hidden="true" />
              {workstation.name}
            </h3>
            <dl className="mt-5 grid gap-x-10 gap-y-4 sm:grid-cols-2">
              {workstation.specs.map((s) => (
                <div key={s.term}>
                  <dt className="text-muted">{s.term}</dt>
                  <dd>{s.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="kontak" className="bg-deep py-20 text-foam lg:py-28">
          <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="section-title">Mari bicara</h2>
              <p className="mt-4 max-w-[46ch] text-lg">
                Punya lowongan, proyek, atau pertanyaan? Email dan WhatsApp adalah cara tercepat.
              </p>
              <ul className="mt-8 space-y-4 text-lg">
                <li>
                  <span className="block text-base text-mist">Email</span>
                  <a href={`mailto:${profile.email}`} className="link hover:text-mist">
                    {profile.email}
                  </a>
                </li>
                <li>
                  <span className="block text-base text-mist">WhatsApp</span>
                  <a href={profile.whatsapp} target="_blank" rel="noopener" className="link hover:text-mist">
                    {profile.phone}
                  </a>
                </li>
                {socials.slice(0, 2).map((s) => (
                  <li key={s.label}>
                    <span className="block text-base text-mist">{s.label}</span>
                    <a href={s.href} target="_blank" rel="noopener" className="link hover:text-mist">
                      {s.handle}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
