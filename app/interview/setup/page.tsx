import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { UploadForm } from "@/components/UploadForm";

export default function InterviewSetupPage() {
  return (
    <main className="min-h-screen bg-background-secondary px-6 py-10">
      <div className="mx-auto max-w-6xl">
        {/* Back button */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-foreground-secondary hover:text-foreground transition-colors duration-200 mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Beranda
        </Link>

        {/* Header */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3.5 py-1.5 mb-4">
            <span className="flex h-1.5 w-1.5 rounded-full bg-primary animate-pulse-soft" />
            <span className="text-xs font-semibold text-primary uppercase tracking-wide">
              Persiapan Wawancara
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground leading-tight">
            Siapkan data kandidat sebelum{" "}
            <span className="gradient-text">wawancara dimulai.</span>
          </h1>
          <p className="mt-3 text-base text-foreground-secondary max-w-xl leading-relaxed">
            Isi profil kandidat, unggah CV, dan biarkan HireMind AI mempersiapkan
            alur wawancara yang dipersonalisasi.
          </p>
        </div>

        <UploadForm />
      </div>
    </main>
  );
}
