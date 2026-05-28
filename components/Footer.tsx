"use client";

import Link from "next/link";
import { BrainCircuit, Twitter, Linkedin, Github } from "lucide-react";

const footerLinks = {
  Produk: [
    { label: "Cara Kerja", href: "#cara-kerja" },
    { label: "Fitur", href: "#fitur" },
    { label: "Demo Wawancara AI", href: "#demo" },
    { label: "Harga", href: "#" },
  ],
  Perusahaan: [
    { label: "Tentang Kami", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Karier", href: "#" },
    { label: "Kontak", href: "#" },
  ],
  Legal: [
    { label: "Kebijakan Privasi", href: "#" },
    { label: "Syarat & Ketentuan", href: "#" },
    { label: "Kebijakan Cookie", href: "#" },
    { label: "GDPR", href: "#" },
  ],
};

const socials = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Github, href: "#", label: "GitHub" },
];

export function Footer() {
  return (
    <footer className="bg-foreground text-background dark:bg-background-secondary dark:text-foreground">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid md:grid-cols-[2fr_1fr_1fr_1fr] gap-12">
          <div>
            <Link href="/" className="flex items-center gap-2.5 mb-5 group">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary shadow-button">
                <BrainCircuit className="h-4 w-4 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <p className="text-sm font-bold tracking-tight leading-none text-white">HireMind</p>
                <p className="text-[10px] font-medium leading-none mt-0.5 text-white/50">Rekrutmen AI</p>
              </div>
            </Link>
            <p className="text-sm text-white/60 leading-relaxed max-w-xs">
              Platform rekrutmen berbasis AI yang membantu tim HR menyaring kandidat lebih cepat,
              mewawancarai lebih cerdas, dan merekrut dengan penuh keyakinan.
            </p>
            <div className="flex items-center gap-3 mt-6">
              {socials.map((social) => (
                <Link key={social.label} href={social.href} aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/60 transition-all duration-200 hover:bg-white/10 hover:text-white hover:border-white/20"
                >
                  <social.icon className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-5">{category}</h4>
              <ul className="space-y-3.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-white/60 hover:text-white transition-colors duration-200">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/40">
            © {new Date().getFullYear()} HireMind AI. Semua hak dilindungi.
          </p>
          <p className="text-sm text-white/40">Dibuat untuk tim HR modern di seluruh Indonesia.</p>
        </div>
      </div>
    </footer>
  );
}
