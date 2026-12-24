import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ArrowUpRight, CodeXml } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { detailed } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => detailed.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = detailed.find((p) => p.slug === slug);
  return { title: project?.name, description: project?.summary };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = detailed.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const project = detailed[index];
  const next = detailed[(index + 1) % detailed.length];

  return (
    <>
      <Header />
      <main id="isi">
        <div className="bg-water">
          <div className={`shell pt-12 lg:pt-16 ${project.image ? "pb-40 lg:pb-64" : "pb-16"}`}>
            <h1 className="text-[clamp(2.75rem,7vw,6rem)]">{project.name}</h1>
            <p className="mt-5 max-w-[56ch] text-xl">{project.summary}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noopener" className="btn btn-solid">
                  Buka situs
                  <ArrowUpRight className="icon" aria-hidden="true" />
                </a>
              )}
              {project.repo && (
                <a href={project.repo} target="_blank" rel="noopener" className="btn btn-quiet">
                  <CodeXml className="icon" aria-hidden="true" />
                  Lihat kode
                </a>
              )}
            </div>
          </div>
        </div>
        <div className="shell">
          {project.image && (
            <Image
              src={project.image}
              alt={`Tampilan ${project.name}`}
              width={1440}
              height={900}
              priority
              className="-mt-32 w-full rounded-2xl lg:-mt-52"
            />
          )}
          <div className="grid gap-12 py-16 lg:grid-cols-[1fr_21rem] lg:gap-20 lg:py-24">
            <div>
              <h2 className="text-4xl sm:text-5xl">Apa yang ada di dalamnya</h2>
              <ul className="mt-8 space-y-5 text-lg">
                {project.points!.map((point) => (
                  <li key={point} className="max-w-[62ch] border-l-3 border-route pl-5">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <dl className="space-y-6 self-start rounded-2xl bg-shoal p-7">
              {project.role && (
                <div>
                  <dt className="text-muted">Peran saya</dt>
                  <dd>{project.role}</dd>
                </div>
              )}
              <div>
                <dt className="text-muted">Teknologi</dt>
                <dd>{project.stack.join(", ")}</dd>
              </div>
              <div>
                <dt className="text-muted">Bidang</dt>
                <dd>{project.kind}</dd>
              </div>
              <div>
                <dt className="text-muted">Tahun</dt>
                <dd>{project.year}</dd>
              </div>
            </dl>
          </div>
          <nav aria-label="Proyek lain" className="flex flex-wrap justify-between gap-4 pb-20">
            <Link href="/#proyek" className="link">
              <ArrowLeft className="icon mr-1.5 inline" aria-hidden="true" />
              Kembali ke daftar proyek
            </Link>
            <Link href={`/proyek/${next.slug}`} className="link">
              Berikutnya: {next.name}
              <ArrowRight className="icon ml-1.5 inline" aria-hidden="true" />
            </Link>
          </nav>
        </div>
      </main>
      <Footer />
    </>
  );
}
