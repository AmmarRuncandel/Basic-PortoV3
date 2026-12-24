import { profile, socials } from "@/data/profile";

export function Footer() {
  return (
    <footer className="bg-ink pb-8 text-paper print:hidden">
      <div className="shell flex flex-col gap-4 border-t border-paper/20 pt-8 text-sm sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.fullName}
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener" className="py-2 hover:text-land">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
