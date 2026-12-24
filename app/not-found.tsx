import Link from "next/link";
import { Header } from "@/components/Header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="isi" className="grid min-h-[calc(100svh-4rem)] place-items-center bg-water px-6 text-center">
        <div>
          <h1 className="text-6xl sm:text-8xl">Di luar peta</h1>
          <p className="mx-auto mt-5 max-w-[40ch] text-lg">
            Alamat ini tidak ada. Mungkin tautannya berubah atau salah ketik.
          </p>
          <Link href="/" className="btn btn-solid mt-7">
            Kembali ke beranda
          </Link>
        </div>
      </main>
    </>
  );
}
