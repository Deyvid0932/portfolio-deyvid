import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/data/site";
import { socialLinks } from "@/data/socials";
import Container from "./ui/Container";

const footerNav = [
  { label: "Inicio", href: "#inicio" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Habilidades", href: "#habilidades" },
  { label: "Contacto", href: "#contacto" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white/60 dark:border-[#1E293B] dark:bg-[#060A10]">
      <Container className="py-8">
        <div className="flex flex-col items-center gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2.5">
            <Link href="#inicio" className="flex items-center gap-2.5">
              <span className="relative flex h-8 w-8 overflow-hidden rounded-xl border border-[#10B981]/40 bg-[#0D1420]">
                <Image
                  src="/avatar.png"
                  alt={siteConfig.fullName}
                  fill
                  sizes="32px"
                  className="object-cover object-top"
                />
              </span>
              <span className="text-base font-bold text-slate-900 dark:text-[#F1F5F9]">
                {siteConfig.name}
                <span className="text-[#10B981]">.</span>
              </span>
            </Link>
          </div>

          <nav
            aria-label="Navegación pie de página"
            className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs sm:text-sm"
          >
            {footerNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-slate-600 transition-colors hover:text-[#10B981] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {socialLinks.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:border-[#10B981]/50 hover:text-[#10B981] dark:border-[#1E293B] dark:bg-[#0D1420] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]"
              >
                <social.icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-slate-200 pt-5 text-center text-xs text-slate-500 dark:border-[#1E293B] dark:text-[#94A3B8] sm:flex-row">
          <p>
            © {year} {siteConfig.fullName}
          </p>
          <p>{siteConfig.role}</p>
        </div>
      </Container>
    </footer>
  );
}
