"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, FileText, Loader2, UploadCloud, X } from "lucide-react";
import { useDropzone } from "react-dropzone";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TECH_POSITIONS, NON_TECH_POSITIONS, IT_POSITIONS, MAX_UPLOAD_SIZE_BYTES } from "@/lib/constants";
import { saveInterviewSession } from "@/lib/client-storage";

const formSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  phoneNumber: z.string().min(8),
  yearsOfExperience: z.string().min(1),
  skills: z.string().min(2),
  linkedInUrl: z.string().url().optional().or(z.literal("")),
  portfolioUrl: z.string().url().optional().or(z.literal("")),
  position: z.custom<(typeof IT_POSITIONS)[number]>(
    (value) => IT_POSITIONS.includes(value as (typeof IT_POSITIONS)[number]),
    "Pilih posisi yang valid.",
  ),
});

type FormValues = z.infer<typeof formSchema>;

const formFields = [
  { label: "Nama Lengkap", name: "fullName", type: "text", placeholder: "cth. Budi Santoso" },
  { label: "Email", name: "email", type: "email", placeholder: "cth. budi@perusahaan.com" },
  { label: "Nomor Telepon", name: "phoneNumber", type: "tel", placeholder: "cth. 08123456789" },
  { label: "Tahun Pengalaman", name: "yearsOfExperience", type: "text", placeholder: "cth. 3" },
  { label: "Keahlian / Skills", name: "skills", type: "text", placeholder: "cth. React, Node.js, Python" },
  { label: "URL LinkedIn (opsional)", name: "linkedInUrl", type: "url", placeholder: "https://linkedin.com/in/username" },
  { label: "URL Portofolio (opsional)", name: "portfolioUrl", type: "url", placeholder: "https://portofolio.com" },
] as const;

export function UploadForm() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [isPending, startTransition] = useTransition();
  const [uploading, setUploading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phoneNumber: "",
      yearsOfExperience: "",
      skills: "",
      linkedInUrl: "",
      portfolioUrl: "",
      position: "" as FormValues["position"],
    },
  });

  const onDrop = useMemo(
    () => (acceptedFiles: File[]) => {
      const selected = acceptedFiles[0];
      if (!selected) return;

      if (selected.type !== "application/pdf") {
        toast.error("Hanya file CV dalam format PDF yang diizinkan.");
        return;
      }

      if (selected.size > MAX_UPLOAD_SIZE_BYTES) {
        toast.error("Ukuran CV maksimal 4MB.");
        return;
      }

      setFile(selected);
    },
    [],
  );

  const dropzone = useDropzone({
    onDrop,
    multiple: false,
    accept: { "application/pdf": [".pdf"] },
  });

  const submitHandler = handleSubmit((values: FormValues) => {
    if (!file) {
      toast.error("Silakan unggah CV dalam format PDF terlebih dahulu.");
      return;
    }

    startTransition(async () => {
      try {
        setUploading(true);
        const data = new FormData();
        data.append("file", file);
        data.append("fullName", String(values.fullName));

        const uploadResponse = await fetch("/api/upload", {
          method: "POST",
          body: data,
        });

        const uploadJson = (await uploadResponse.json()) as {
          error?: string;
          sessionId?: string;
          fileName?: string;
          extractedText?: string;
        };

        if (!uploadResponse.ok) {
          throw new Error(uploadJson.error || "Gagal mengunggah CV.");
        }

        if (!uploadJson.sessionId || !uploadJson.fileName || !uploadJson.extractedText) {
          throw new Error("Respons upload tidak lengkap.");
        }

        saveInterviewSession({
          profile: {
            fullName: values.fullName,
            email: values.email,
            phoneNumber: values.phoneNumber,
            yearsOfExperience: values.yearsOfExperience,
            skills: values.skills,
            linkedInUrl: values.linkedInUrl?.trim() ? values.linkedInUrl.trim() : undefined,
            portfolioUrl: values.portfolioUrl?.trim() ? values.portfolioUrl.trim() : undefined,
            position: values.position,
            sessionId: uploadJson.sessionId,
            cvFileName: uploadJson.fileName,
          },
          cvContext: uploadJson.extractedText,
        });

        toast.success("CV berhasil diproses. Konteks wawancara telah disiapkan.");
        router.push(`/interview/chat/${uploadJson.sessionId}`);
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : "Terjadi kesalahan. Coba lagi.",
        );
      } finally {
        setUploading(false);
      }
    });
  });

  return (
    <Card className="mx-auto max-w-5xl">
      <CardHeader className="pb-2">
        <CardTitle>Pengaturan Wawancara Kandidat</CardTitle>
        <CardDescription>
          Isi profil kandidat, unggah CV, dan biarkan HireMind AI mempersiapkan
          alur wawancara secara otomatis.
        </CardDescription>
      </CardHeader>

      <CardContent className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] pt-4">
        {/* ── Form kiri ── */}
        <form className="grid gap-5" onSubmit={submitHandler}>
          <div className="grid gap-5 md:grid-cols-2">
            {formFields.map((field) => (
              <div
                key={field.name}
                className={field.name === "portfolioUrl" ? "md:col-span-2" : ""}
              >
                <Label htmlFor={field.name} className="mb-2 block">
                  {field.label}
                </Label>
                <Input
                  id={field.name}
                  type={field.type}
                  placeholder={field.placeholder}
                  {...register(field.name as keyof FormValues)}
                />
                {errors[field.name as keyof FormValues] && (
                  <p className="mt-1.5 text-xs font-medium text-danger">
                    Kolom ini wajib diisi dan harus valid.
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Posisi */}
          <div>
            <Label className="mb-2 block">Posisi yang Dilamar</Label>
            <Controller
              control={control}
              name="position"
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value || ""}>
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih posisi (teknologi / non-teknologi)" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="_group_tech" disabled className="font-bold text-foreground-muted text-xs uppercase tracking-wide">
                      ─ Posisi Teknologi ─
                    </SelectItem>
                    {TECH_POSITIONS.map((position) => (
                      <SelectItem key={position} value={position}>
                        {position}
                      </SelectItem>
                    ))}
                    <SelectItem value="_group_non_tech" disabled className="font-bold text-foreground-muted text-xs uppercase tracking-wide mt-1">
                      ─ Posisi Non-Teknologi ─
                    </SelectItem>
                    {NON_TECH_POSITIONS.map((position) => (
                      <SelectItem key={position} value={position}>
                        {position}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.position && (
              <p className="mt-1.5 text-xs font-medium text-danger">
                Silakan pilih posisi yang dilamar.
              </p>
            )}
          </div>

          <Button type="submit" size="lg" disabled={isPending || uploading} className="w-full mt-2">
            {uploading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Memproses CV...
              </>
            ) : (
              "Mulai Wawancara"
            )}
          </Button>
        </form>

        {/* ── Panel kanan ── */}
        <div className="space-y-5">
          {/* Dropzone */}
          <div {...dropzone.getRootProps()}>
            <motion.div
              whileHover={{ scale: 1.01 }}
              className={`flex min-h-[240px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center transition-all duration-200 ${
                dropzone.isDragActive
                  ? "border-primary bg-blue-50 dark:bg-blue-900/20"
                  : file
                  ? "border-success bg-green-50 dark:bg-green-900/20"
                  : "border-card-border bg-background-secondary dark:bg-background-tertiary hover:border-primary/40 hover:bg-blue-50/50 dark:hover:bg-blue-900/10"
              }`}
            >
              <input {...dropzone.getInputProps()} accept=".pdf,application/pdf" />

              {!file ? (
                <>
                  <div
                    className={`rounded-2xl p-4 mb-4 transition-colors duration-200 ${
                      dropzone.isDragActive ? "bg-primary/10" : "bg-primary/5"
                    }`}
                  >
                    <UploadCloud
                      className={`h-8 w-8 transition-colors duration-200 ${
                        dropzone.isDragActive ? "text-primary" : "text-primary/60"
                      }`}
                    />
                  </div>
                  <p className="text-base font-semibold text-foreground">
                    {dropzone.isDragActive
                      ? "Lepaskan file CV di sini"
                      : "Seret & lepas CV PDF ke sini"}
                  </p>
                    <p className="mt-2 text-sm text-foreground-muted leading-relaxed max-w-xs">
                    Atau klik untuk memilih file. Hanya file PDF, maksimal 4MB.
                  </p>
                  <span className="mt-4 inline-block rounded-lg bg-background border border-card-border px-4 py-2 text-xs font-semibold text-foreground-secondary shadow-sm">
                    Pilih File PDF
                  </span>
                </>
              ) : (
                <AnimatePresence>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col items-center gap-3 w-full"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 dark:bg-green-900/30">
                      <CheckCircle2 className="h-7 w-7 text-success" />
                    </div>
                    <div className="w-full rounded-xl border border-green-200 dark:border-green-800 bg-background px-4 py-3 flex items-center gap-3">
                      <FileText className="h-5 w-5 text-success flex-shrink-0" />
                      <div className="flex-1 min-w-0 text-left">
                        <p className="text-sm font-semibold text-foreground truncate">
                          {file.name}
                        </p>
                        <p className="text-xs text-foreground-muted mt-0.5">
                          {Math.round(file.size / 1024)} KB · PDF
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setFile(null);
                        }}
                        className="flex h-6 w-6 items-center justify-center rounded-full bg-background-secondary hover:bg-background-tertiary transition-colors"
                      >
                        <X className="h-3 w-3 text-foreground-muted" />
                      </button>
                    </div>
                    <p className="text-xs text-success font-medium">
                      CV berhasil diunggah ✓
                    </p>
                  </motion.div>
                </AnimatePresence>
              )}
            </motion.div>
          </div>

          {/* Info card */}
          <Card>
            <CardContent className="p-5 space-y-3">
              <p className="text-sm font-semibold text-foreground">
                Proses yang dilakukan HireMind AI:
              </p>
              {[
                "Mengekstrak konten CV dari file PDF yang diunggah.",
                "Menganalisis pengalaman, keahlian, dan pencapaian kandidat.",
                "Menyimpan konteks wawancara untuk referensi selama sesi berlangsung.",
                "Mengajukan pertanyaan wawancara yang dipersonalisasi sesuai latar belakang kandidat.",
              ].map((step, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 mt-0.5">
                    <span className="text-[10px] font-bold text-primary">{i + 1}</span>
                  </div>
                  <p className="text-sm text-foreground-secondary leading-relaxed">{step}</p>
                </div>
              ))}
              <p className="text-xs text-foreground-muted">Upload CV PDF maksimal 4MB.</p>
            </CardContent>
          </Card>
        </div>
      </CardContent>
    </Card>
  );
}
