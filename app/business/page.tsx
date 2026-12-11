"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Edit3,
  Eye,
  FileText,
  Globe,
  Mail,
  Moon,
  Phone,
  Plus,
  Printer,
  RotateCcw,
  Shield,
  Sun,
  Trash2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Lang } from "@/lib/portfolio-addons";

type TemplateKey = "nda" | "sow" | "spk" | "bast";

interface MilestoneRow {
  phase: string;
  activity: string;
  target: string;
}

interface PaymentRow {
  term: string;
  portion: string;
  note: string;
}

interface BastRow {
  item: string;
  status: string;
}

const getDefaults = (lang: Lang) => ({
  docDate: lang === "id" ? "11 Desember 2026" : "December 11, 2026",
  clientName: lang === "id" ? "Bapak/Ibu [Nama Klien]" : "[Client Full Name]",
  clientRole: lang === "id" ? "Perwakilan Perusahaan / PIC" : "Authorized Signatory / PIC",
  companyName: lang === "id" ? "[Nama Perusahaan / Instansi]" : "[Company / Organization Name]",
  projectTitle:
    lang === "id"
      ? "[Sistem Monitoring IoT / Aplikasi Web Full-Stack]"
      : "[IoT Monitoring System / Full-Stack Web App]",
  scopeType: "Hardware IoT + Dashboard Web",
  fee: "Rp 15.000.000",
  timeline: lang === "id" ? "4 Minggu (28 Hari Kerja)" : "4 Weeks (28 Working Days)",
  contractorName: "Alfi Maulana Al-Farisi",
  contractorTitle: "Lead IoT & Full-Stack Engineer",
  ndaScopeBody:
    lang === "id"
      ? "Seluruh spesifikasi teknis, skematik hardware/PCB, kredensial server/VPN, topologi jaringan, desain arsitektur, serta data operasional terkait proyek ini."
      : "All technical specifications, hardware/PCB schematics, server/VPN credentials, network topologies, architecture designs, and operational data related to this project.",
  ndaTermBody:
    lang === "id"
      ? "Pihak Kedua wajib menjaga kerahasiaan data dan hanya menggunakannya untuk penyelesaian proyek. Perjanjian ini berlaku selama masa pengerjaan hingga 2 (dua) tahun setelah proyek selesai."
      : "The Receiving Party agrees to protect all Confidential Information strictly for project delivery. Effective throughout the project and for 2 (two) years post-completion.",
  sowDeliverables:
    lang === "id"
      ? [
          "Dokumen arsitektur sistem & diagram wiring / jaringan",
          "Firmware / Backend API / Database & Frontend UI",
          "Pengujian fungsional (FAT / UAT) & simulasi beban",
          "Serah terima source code, panduan deploy, & training",
        ]
      : [
          "System architecture & wiring / network diagram",
          "Embedded firmware / Backend API / DB & Frontend UI",
          "Functional testing (FAT / UAT) & load verification",
          "Source code handover, deployment guide, & walkthrough",
        ],
  sowMilestones:
    lang === "id"
      ? [
          {
            phase: "Phase 1",
            activity: "Requirement lock, desain arsitektur, & pengadaan BOM hardware",
            target: "Week 1",
          },
          {
            phase: "Phase 2",
            activity: "Pengembangan inti (Firmware / Backend / UI Dashboard) & integrasi",
            target: "Week 2–3",
          },
          {
            phase: "Phase 3",
            activity: "UAT bersama klien, deployment produksi, & serah terima (BAST)",
            target: "Week 4",
          },
        ]
      : [
          {
            phase: "Phase 1",
            activity: "Requirement lock, architecture design, & hardware BOM",
            target: "Week 1",
          },
          {
            phase: "Phase 2",
            activity: "Core engineering build & protocol/API integration",
            target: "Week 2–3",
          },
          {
            phase: "Phase 3",
            activity: "Client UAT, production deployment, & final handover",
            target: "Week 4",
          },
        ],
  spkPayments:
    lang === "id"
      ? [
          {
            term: "Termin 1 (DP)",
            portion: "40%",
            note: "Sebelum kickoff & pengadaan komponen dimulai",
          },
          {
            term: "Termin 2 (Progress)",
            portion: "30%",
            note: "Setelah demo fungsional / integrasi modul utama selesai",
          },
          {
            term: "Termin 3 (Pelunasan)",
            portion: "30%",
            note: "Saat UAT selesai & sebelum penyerahan akses penuh (BAST)",
          },
        ]
      : [
          {
            term: "Payment 1 (Deposit)",
            portion: "40%",
            note: "Prior to kickoff and hardware procurement",
          },
          {
            term: "Payment 2 (Milestone)",
            portion: "30%",
            note: "Upon core prototype / integration demonstration",
          },
          {
            term: "Payment 3 (Final)",
            portion: "30%",
            note: "Upon UAT sign-off prior to full handover (BAST)",
          },
        ],
  spkWarrantyBody:
    lang === "id"
      ? "Setelah pelunasan 100%, source code spesifik proyek menjadi milik Klien disertai garansi perbaikan bug gratis 30 hari kalender sejak tanggal BAST."
      : "Upon 100% payment, project-specific source code transfers to Client with a 30-day calendar bug-fix warranty post-BAST.",
  bastIntro:
    lang === "id"
      ? "Menyatakan bahwa Pihak Kedua telah menyelesaikan dan menyerahkan seluruh deliverables proyek kepada Pihak Pertama dalam kondisi baik dan teruji:"
      : "Certifies that the Contractor has completed and handed over all project deliverables to the Client in good working order following successful UAT:",
  bastItems:
    lang === "id"
      ? [
          {
            item: "Source code repository proyek & konfigurasi Docker/deployment",
            status: "VERIFIED",
          },
          {
            item: "Unit hardware / prototype IoT (jika termasuk dalam SOW)",
            status: "VERIFIED",
          },
          {
            item: "Dokumentasi teknis, kredensial admin, & panduan operasional",
            status: "VERIFIED",
          },
          {
            item: "Aktivasi masa garansi bug-fix 30 hari kalender",
            status: "ACTIVE",
          },
        ]
      : [
          {
            item: "Project source code repository & deployment configuration",
            status: "VERIFIED",
          },
          {
            item: "IoT hardware / prototype units (if included in SOW)",
            status: "VERIFIED",
          },
          {
            item: "Technical documentation, admin credentials, & user guide",
            status: "VERIFIED",
          },
          {
            item: "30-day calendar bug-fix warranty activation",
            status: "ACTIVE",
          },
        ],
  notesTitle:
    lang === "id" ? "Catatan / Keterangan Tambahan" : "Additional Notes & Remarks",
  notesBody:
    lang === "id"
      ? "1. Dokumen ini berlaku 14 hari kalender sejak tanggal diterbitkan.\n2. Penyesuaian lingkup kerja di luar kesepakatan awal akan dibuatkan addendum terpisah."
      : "1. This document is valid for 14 calendar days from the issue date.\n2. Any scope changes beyond the initial agreement will be covered in a separate addendum.",
});

const inputClass =
  "mt-1 w-full rounded-md border border-zinc-300 bg-transparent px-3 py-1.5 text-sm focus:border-emerald-500 focus:outline-none dark:border-zinc-700";

export default function BusinessTemplatesPage() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [lang, setLang] = useState<Lang>("id");
  const [activeTab, setActiveTab] = useState<TemplateKey>("sow");
  const [previewMode, setPreviewMode] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const initial = getDefaults("id");

  // General document fields
  const [customDocCode, setCustomDocCode] = useState("");
  const [docDate, setDocDate] = useState(initial.docDate);
  const [clientName, setClientName] = useState(initial.clientName);
  const [clientRole, setClientRole] = useState(initial.clientRole);
  const [companyName, setCompanyName] = useState(initial.companyName);
  const [projectTitle, setProjectTitle] = useState(initial.projectTitle);
  const [scopeType, setScopeType] = useState(initial.scopeType);
  const [fee, setFee] = useState(initial.fee);
  const [timeline, setTimeline] = useState(initial.timeline);
  const [contractorName, setContractorName] = useState(initial.contractorName);
  const [contractorTitle, setContractorTitle] = useState(initial.contractorTitle);

  // NDA custom fields
  const [ndaScopeBody, setNdaScopeBody] = useState(initial.ndaScopeBody);
  const [ndaTermBody, setNdaTermBody] = useState(initial.ndaTermBody);

  // SOW custom fields
  const [sowDeliverables, setSowDeliverables] = useState<string[]>(initial.sowDeliverables);
  const [sowMilestones, setSowMilestones] = useState<MilestoneRow[]>(initial.sowMilestones);

  // SPK custom fields
  const [spkPayments, setSpkPayments] = useState<PaymentRow[]>(initial.spkPayments);
  const [spkWarrantyBody, setSpkWarrantyBody] = useState(initial.spkWarrantyBody);

  // BAST custom fields
  const [bastIntro, setBastIntro] = useState(initial.bastIntro);
  const [bastItems, setBastItems] = useState<BastRow[]>(initial.bastItems);

  // Optional Notes / Remarks
  const [showNotes, setShowNotes] = useState(false);
  const [notesTitle, setNotesTitle] = useState(initial.notesTitle);
  const [notesBody, setNotesBody] = useState(initial.notesBody);

  const applyDefaultsForLang = (nextLang: Lang) => {
    const d = getDefaults(nextLang);
    setDocDate(d.docDate);
    setClientName(d.clientName);
    setClientRole(d.clientRole);
    setCompanyName(d.companyName);
    setProjectTitle(d.projectTitle);
    setScopeType(d.scopeType);
    setFee(d.fee);
    setTimeline(d.timeline);
    setContractorName(d.contractorName);
    setContractorTitle(d.contractorTitle);
    setNdaScopeBody(d.ndaScopeBody);
    setNdaTermBody(d.ndaTermBody);
    setSowDeliverables(d.sowDeliverables);
    setSowMilestones(d.sowMilestones);
    setSpkPayments(d.spkPayments);
    setSpkWarrantyBody(d.spkWarrantyBody);
    setBastIntro(d.bastIntro);
    setBastItems(d.bastItems);
    setNotesTitle(d.notesTitle);
    setNotesBody(d.notesBody);
    setCustomDocCode("");
  };

  const docCode = customDocCode.trim() || `DOC-${activeTab.toUpperCase()}-2026-001`;

  const docTitles: Record<TemplateKey, { en: string; id: string; tag: string }> = {
    nda: {
      en: "NON-DISCLOSURE AGREEMENT",
      id: "PERJANJIAN KERAHASIAAN (NDA)",
      tag: "CONFIDENTIAL",
    },
    sow: {
      en: "STATEMENT OF WORK",
      id: "RINCIAN LINGKUP PEKERJAAN (SOW)",
      tag: "PROPOSAL & SCOPE",
    },
    spk: {
      en: "FREELANCE SERVICE AGREEMENT",
      id: "SURAT PERINTAH KERJA (SPK)",
      tag: "CONTRACT",
    },
    bast: {
      en: "PROJECT HANDOVER CERTIFICATE",
      id: "BERITA ACARA SERAH TERIMA (BAST)",
      tag: "HANDOVER",
    },
  };

  const notesText =
    showNotes && notesBody.trim() ? `\n\n${notesTitle}:\n${notesBody}` : "";

  const plainTemplates: Record<TemplateKey, string> = {
    nda: `${docTitles.nda[lang]} (${docCode})\nDate: ${docDate}\nClient: ${clientName} - ${clientRole} (${companyName})\nProject: ${projectTitle}\nContractor: ${contractorName} (${contractorTitle})\n\n1. Confidential Information:\n${ndaScopeBody}\n\n2. Obligations & Term:\n${ndaTermBody}${notesText}`,
    sow: `${docTitles.sow[lang]} (${docCode})\nDate: ${docDate}\nClient: ${clientName} (${companyName})\nProject: ${projectTitle}\nScope: ${scopeType} | Fee: ${fee} | Timeline: ${timeline}\n\nDeliverables:\n${sowDeliverables.map((d) => `- ${d}`).join("\n")}\n\nMilestones:\n${sowMilestones.map((m) => `- ${m.phase} (${m.target}): ${m.activity}`).join("\n")}${notesText}`,
    spk: `${docTitles.spk[lang]} (${docCode})\nDate: ${docDate}\nClient: ${clientName} (${companyName})\nProject: ${projectTitle} (${scopeType})\nFee: ${fee} | Timeline: ${timeline}\n\nPayment Schedule:\n${spkPayments.map((p) => `- ${p.term} (${p.portion}): ${p.note}`).join("\n")}\n\nWarranty & IP:\n${spkWarrantyBody}${notesText}`,
    bast: `${docTitles.bast[lang]} (${docCode})\nDate: ${docDate}\nClient: ${clientName} (${companyName})\nProject: ${projectTitle}\n\n${bastIntro}\n\nHandover Items:\n${bastItems.map((b, i) => `${i + 1}. ${b.item} [${b.status}]`).join("\n")}${notesText}`,
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(plainTemplates[activeTab]);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <main className="min-h-screen bg-zinc-50 text-zinc-950 print:bg-white print:text-zinc-950 dark:bg-zinc-950 dark:text-zinc-50">
      <header className="sticky top-0 z-40 border-b border-zinc-200 bg-zinc-50/95 backdrop-blur print:hidden dark:border-zinc-800 dark:bg-zinc-950/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            {lang === "id" ? "Kembali ke Portofolio" : "Back to Portfolio"}
          </Link>

          <div className="flex items-center gap-2">
            <div className="flex items-center rounded-md border border-zinc-200 bg-white p-0.5 dark:border-zinc-800 dark:bg-zinc-900">
              <button
                type="button"
                onClick={() => {
                  setLang("en");
                  applyDefaultsForLang("en");
                }}
                className={`rounded px-2 py-1 text-xs font-medium ${
                  lang === "en"
                    ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950"
                    : "text-zinc-500"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => {
                  setLang("id");
                  applyDefaultsForLang("id");
                }}
                className={`rounded px-2 py-1 text-xs font-medium ${
                  lang === "id"
                    ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950"
                    : "text-zinc-500"
                }`}
              >
                ID
              </button>
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label="Toggle theme"
            >
              {mounted && theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 print:max-w-none print:p-0 sm:px-6 sm:py-10">
        {/* Hero Title */}
        <div className="flex flex-col justify-between gap-4 print:hidden sm:flex-row sm:items-end">
          <div>
            <Badge
              variant="outline"
              className="mb-2.5 rounded-md text-emerald-700 dark:text-emerald-300"
            >
              <Shield className="mr-1.5 h-3.5 w-3.5" />
              {lang === "id" ? "Custom Document Builder" : "Custom Document Builder"}
            </Badge>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {lang === "id"
                ? "Custom Kontrak, NDA, SOW & BAST"
                : "Custom Contract, NDA, SOW & Handover"}
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-zinc-600 dark:text-zinc-300">
              {lang === "id"
                ? "Sesuaikan seluruh isi dokumen sesuai kebutuhan proyek, lalu klik Preview & Print untuk mencetak PDF berlogo AM."
                : "Customize every section of your document, then switch to Preview & Print to export a branded AM PDF."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              size="sm"
              variant={!previewMode ? "default" : "outline"}
              onClick={() => setPreviewMode(false)}
              className="gap-1.5"
            >
              <Edit3 className="h-3.5 w-3.5" />
              {lang === "id" ? "1. Edit / Custom Input" : "1. Edit / Custom Input"}
            </Button>
            <Button
              size="sm"
              variant={previewMode ? "default" : "outline"}
              onClick={() => setPreviewMode(true)}
              className="gap-1.5"
            >
              <Eye className="h-3.5 w-3.5" />
              {lang === "id" ? "2. Preview Siap Print" : "2. Print Preview"}
            </Button>
          </div>
        </div>

        {/* Document Type Selector & Print Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
          <div className="flex flex-wrap gap-2">
            {(
              [
                ["nda", "1. NDA"],
                ["sow", "2. SOW (Scope)"],
                ["spk", "3. SPK / Kontrak"],
                ["bast", "4. BAST (Handover)"],
              ] as Array<[TemplateKey, string]>
            ).map(([key, label]) => (
              <Button
                key={key}
                size="sm"
                variant={activeTab === key ? "default" : "outline"}
                onClick={() => setActiveTab(key)}
                className="gap-1.5 rounded-md"
              >
                <FileText className="h-3.5 w-3.5" />
                {label}
              </Button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {!previewMode && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => applyDefaultsForLang(lang)}
                className="gap-1.5"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {lang === "id" ? "Reset Default" : "Reset"}
              </Button>
            )}
            <Button size="sm" variant="outline" onClick={handleCopy} className="gap-1.5">
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-500" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              {copied
                ? lang === "id"
                  ? "Tersalin"
                  : "Copied"
                : lang === "id"
                  ? "Salin Teks"
                  : "Copy Text"}
            </Button>
            <Button
              size="sm"
              onClick={() => window.print()}
              className="gap-1.5 bg-emerald-600 text-white hover:bg-emerald-500"
            >
              <Printer className="h-3.5 w-3.5" />
              {lang === "id" ? "Cetak / Save PDF" : "Print / Save PDF"}
            </Button>
          </div>
        </div>

        {/* ─── CUSTOM INPUT EDITOR PANEL (Hidden in Preview Mode & Print) ─── */}
        {!previewMode && (
          <div className="space-y-4 print:hidden">
            {/* General Information Card */}
            <Card className="border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
              <CardContent className="space-y-4 p-5">
                <div className="flex items-center justify-between border-b border-zinc-200 pb-2.5 dark:border-zinc-800">
                  <h2 className="text-sm font-semibold">
                    {lang === "id"
                      ? "Informasi Umum & Identitas Dokumen"
                      : "General Document & Client Details"}
                  </h2>
                  <span className="font-mono text-xs text-zinc-500">{docCode}</span>
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <label className="text-xs font-medium text-zinc-500">
                      {lang === "id" ? "Nomor Dokumen (Opsional)" : "Document No. (Optional)"}
                    </label>
                    <input
                      value={customDocCode}
                      onChange={(e) => setCustomDocCode(e.target.value)}
                      placeholder={`DOC-${activeTab.toUpperCase()}-2026-001`}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-zinc-500">
                      {lang === "id" ? "Tanggal Dokumen" : "Document Date"}
                    </label>
                    <input
                      value={docDate}
                      onChange={(e) => setDocDate(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-zinc-500">
                      {lang === "id" ? "Nama Klien" : "Client Name"}
                    </label>
                    <input
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-zinc-500">
                      {lang === "id" ? "Jabatan / PIC Klien" : "Client Role / Title"}
                    </label>
                    <input
                      value={clientRole}
                      onChange={(e) => setClientRole(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-zinc-500">
                      {lang === "id" ? "Perusahaan / Instansi" : "Company / Organization"}
                    </label>
                    <input
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-zinc-500">
                      {lang === "id" ? "Nama Proyek" : "Project Title"}
                    </label>
                    <input
                      value={projectTitle}
                      onChange={(e) => setProjectTitle(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-zinc-500">
                      {lang === "id" ? "Kategori Lingkup" : "Scope Category"}
                    </label>
                    <input
                      value={scopeType}
                      onChange={(e) => setScopeType(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-zinc-500">
                      {lang === "id" ? "Nilai Kontrak" : "Project Fee"}
                    </label>
                    <input
                      value={fee}
                      onChange={(e) => setFee(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-zinc-500">
                      {lang === "id" ? "Estimasi Durasi" : "Estimated Timeline"}
                    </label>
                    <input
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-zinc-500">
                      {lang === "id" ? "Nama Pelaksana" : "Contractor Name"}
                    </label>
                    <input
                      value={contractorName}
                      onChange={(e) => setContractorName(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-xs font-medium text-zinc-500">
                      {lang === "id" ? "Jabatan Pelaksana" : "Contractor Title"}
                    </label>
                    <input
                      value={contractorTitle}
                      onChange={(e) => setContractorTitle(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Document-Specific Custom Inputs */}
            <Card className="border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
              <CardContent className="space-y-4 p-5">
                <div className="border-b border-zinc-200 pb-2.5 dark:border-zinc-800">
                  <h2 className="text-sm font-semibold">
                    {lang === "id"
                      ? `Custom Konten: ${docTitles[activeTab].id}`
                      : `Custom Content: ${docTitles[activeTab].en}`}
                  </h2>
                </div>

                {activeTab === "nda" && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="text-xs font-medium text-zinc-500">
                        {lang === "id"
                          ? "1. Ruang Lingkup Informasi Rahasia"
                          : "1. Confidential Information Scope"}
                      </label>
                      <textarea
                        rows={4}
                        value={ndaScopeBody}
                        onChange={(e) => setNdaScopeBody(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-zinc-500">
                        {lang === "id"
                          ? "2. Kewajiban & Masa Berlaku"
                          : "2. Obligations & Term"}
                      </label>
                      <textarea
                        rows={4}
                        value={ndaTermBody}
                        onChange={(e) => setNdaTermBody(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  </div>
                )}

                {activeTab === "sow" && (
                  <div className="space-y-5">
                    <div>
                      <div className="mb-2 flex items-center justify-between">
                        <label className="text-xs font-semibold text-zinc-600 dark:text-zinc-300">
                          {lang === "id" ? "1. Daftar Deliverables" : "1. Deliverables List"}
                        </label>
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            setSowDeliverables([
                              ...sowDeliverables,
                              lang === "id" ? "Deliverable baru..." : "New deliverable...",
                            ])
                          }
                          className="h-7 gap-1 px-2 text-xs"
                        >
                          <Plus className="h-3 w-3" />
                          {lang === "id" ? "Tambah" : "Add"}
                        </Button>
                      </div>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {sowDeliverables.map((item, idx) => (
                          <div key={idx} className="flex items-center gap-1.5">
                            <input
                              value={item}
                              onChange={(e) => {
                                const next = [...sowDeliverables];
                                next[idx] = e.target.value;
                                setSowDeliverables(next);
                              }}
                              className="w-full rounded-md border border-zinc-300 bg-transparent px-3 py-1.5 text-sm dark:border-zinc-700"
                            />
                            <Button
                              type="button"
                              size="icon"
                              variant="ghost"
                              onClick={() =>
                                setSowDeliverables(sowDeliverables.filter((_, i) => i !== idx))
                              }
                              aria-label="Remove deliverable"
                              className="h-8 w-8 shrink-0 text-zinc-400 hover:text-red-500"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="mb-2 flex items-center justify-between">
                        <label className="text-xs font-semibold text-zinc-600 dark:text-zinc-300">
                          {lang === "id" ? "2. Jadwal Milestone" : "2. Project Milestones"}
                        </label>
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            setSowMilestones([
                              ...sowMilestones,
                              {
                                phase: `Phase ${sowMilestones.length + 1}`,
                                activity:
                                  lang === "id" ? "Aktivitas milestone..." : "Milestone activity...",
                                target: `Week ${sowMilestones.length + 1}`,
                              },
                            ])
                          }
                          className="h-7 gap-1 px-2 text-xs"
                        >
                          <Plus className="h-3 w-3" />
                          {lang === "id" ? "Tambah Baris" : "Add Row"}
                        </Button>
                      </div>
                      <div className="space-y-2">
                        {sowMilestones.map((row, idx) => (
                          <div
                            key={idx}
                            className="grid gap-2 sm:grid-cols-[120px_1fr_120px_36px]"
                          >
                            <input
                              value={row.phase}
                              onChange={(e) => {
                                const next = [...sowMilestones];
                                next[idx] = { ...next[idx], phase: e.target.value };
                                setSowMilestones(next);
                              }}
                              placeholder="Phase"
                              className="rounded-md border border-zinc-300 bg-transparent px-2.5 py-1.5 text-sm dark:border-zinc-700"
                            />
                            <input
                              value={row.activity}
                              onChange={(e) => {
                                const next = [...sowMilestones];
                                next[idx] = { ...next[idx], activity: e.target.value };
                                setSowMilestones(next);
                              }}
                              placeholder="Activity"
                              className="rounded-md border border-zinc-300 bg-transparent px-2.5 py-1.5 text-sm dark:border-zinc-700"
                            />
                            <input
                              value={row.target}
                              onChange={(e) => {
                                const next = [...sowMilestones];
                                next[idx] = { ...next[idx], target: e.target.value };
                                setSowMilestones(next);
                              }}
                              placeholder="Target"
                              className="rounded-md border border-zinc-300 bg-transparent px-2.5 py-1.5 text-sm dark:border-zinc-700"
                            />
                            <Button
                              type="button"
                              size="icon"
                              variant="ghost"
                              onClick={() =>
                                setSowMilestones(sowMilestones.filter((_, i) => i !== idx))
                              }
                              aria-label="Remove milestone"
                              className="h-8 w-8 text-zinc-400 hover:text-red-500"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "spk" && (
                  <div className="space-y-4">
                    <div>
                      <div className="mb-2 flex items-center justify-between">
                        <label className="text-xs font-semibold text-zinc-600 dark:text-zinc-300">
                          {lang === "id" ? "1. Termin Pembayaran" : "1. Payment Schedule"}
                        </label>
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            setSpkPayments([
                              ...spkPayments,
                              {
                                term: `Termin ${spkPayments.length + 1}`,
                                portion: "25%",
                                note: lang === "id" ? "Keterangan termin..." : "Payment trigger...",
                              },
                            ])
                          }
                          className="h-7 gap-1 px-2 text-xs"
                        >
                          <Plus className="h-3 w-3" />
                          {lang === "id" ? "Tambah Termin" : "Add Term"}
                        </Button>
                      </div>
                      <div className="space-y-2">
                        {spkPayments.map((row, idx) => (
                          <div
                            key={idx}
                            className="grid gap-2 sm:grid-cols-[180px_90px_1fr_36px]"
                          >
                            <input
                              value={row.term}
                              onChange={(e) => {
                                const next = [...spkPayments];
                                next[idx] = { ...next[idx], term: e.target.value };
                                setSpkPayments(next);
                              }}
                              placeholder="Termin"
                              className="rounded-md border border-zinc-300 bg-transparent px-2.5 py-1.5 text-sm dark:border-zinc-700"
                            />
                            <input
                              value={row.portion}
                              onChange={(e) => {
                                const next = [...spkPayments];
                                next[idx] = { ...next[idx], portion: e.target.value };
                                setSpkPayments(next);
                              }}
                              placeholder="%"
                              className="rounded-md border border-zinc-300 bg-transparent px-2.5 py-1.5 text-sm dark:border-zinc-700"
                            />
                            <input
                              value={row.note}
                              onChange={(e) => {
                                const next = [...spkPayments];
                                next[idx] = { ...next[idx], note: e.target.value };
                                setSpkPayments(next);
                              }}
                              placeholder="Keterangan"
                              className="rounded-md border border-zinc-300 bg-transparent px-2.5 py-1.5 text-sm dark:border-zinc-700"
                            />
                            <Button
                              type="button"
                              size="icon"
                              variant="ghost"
                              onClick={() =>
                                setSpkPayments(spkPayments.filter((_, i) => i !== idx))
                              }
                              aria-label="Remove payment term"
                              className="h-8 w-8 text-zinc-400 hover:text-red-500"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-medium text-zinc-500">
                        {lang === "id"
                          ? "2. Garansi & Hak Kekayaan Intelektual (IP)"
                          : "2. Warranty & Intellectual Property Clause"}
                      </label>
                      <textarea
                        rows={3}
                        value={spkWarrantyBody}
                        onChange={(e) => setSpkWarrantyBody(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  </div>
                )}

                {activeTab === "bast" && (
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-medium text-zinc-500">
                        {lang === "id" ? "Kalimat Pembuka BAST" : "Handover Opening Statement"}
                      </label>
                      <textarea
                        rows={2}
                        value={bastIntro}
                        onChange={(e) => setBastIntro(e.target.value)}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <div className="mb-2 flex items-center justify-between">
                        <label className="text-xs font-semibold text-zinc-600 dark:text-zinc-300">
                          {lang === "id" ? "Daftar Item Serah Terima" : "Handover Checklist Items"}
                        </label>
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            setBastItems([
                              ...bastItems,
                              {
                                item:
                                  lang === "id" ? "Item serah terima baru..." : "New handover item...",
                                status: "VERIFIED",
                              },
                            ])
                          }
                          className="h-7 gap-1 px-2 text-xs"
                        >
                          <Plus className="h-3 w-3" />
                          {lang === "id" ? "Tambah Item" : "Add Item"}
                        </Button>
                      </div>
                      <div className="space-y-2">
                        {bastItems.map((row, idx) => (
                          <div key={idx} className="grid gap-2 sm:grid-cols-[1fr_130px_36px]">
                            <input
                              value={row.item}
                              onChange={(e) => {
                                const next = [...bastItems];
                                next[idx] = { ...next[idx], item: e.target.value };
                                setBastItems(next);
                              }}
                              className="rounded-md border border-zinc-300 bg-transparent px-2.5 py-1.5 text-sm dark:border-zinc-700"
                            />
                            <input
                              value={row.status}
                              onChange={(e) => {
                                const next = [...bastItems];
                                next[idx] = { ...next[idx], status: e.target.value };
                                setBastItems(next);
                              }}
                              className="rounded-md border border-zinc-300 bg-transparent px-2.5 py-1.5 font-mono text-xs uppercase dark:border-zinc-700"
                            />
                            <Button
                              type="button"
                              size="icon"
                              variant="ghost"
                              onClick={() =>
                                setBastItems(bastItems.filter((_, i) => i !== idx))
                              }
                              aria-label="Remove item"
                              className="h-8 w-8 text-zinc-400 hover:text-red-500"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Optional Note / Keterangan Tambahan */}
            <Card className="border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
              <CardContent className="space-y-3 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-sm font-semibold">
                      {lang === "id"
                        ? "Note / Keterangan Lainnya (Opsional)"
                        : "Additional Notes / Remarks (Optional)"}
                    </h2>
                    <p className="text-xs text-zinc-500">
                      {lang === "id"
                        ? "Aktifkan jika ingin menampilkan catatan tambahan pada dokumen cetak."
                        : "Enable to include extra remarks or notes on the printed document."}
                    </p>
                  </div>
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-zinc-200 px-3 py-1.5 text-xs font-medium dark:border-zinc-700">
                    <input
                      type="checkbox"
                      checked={showNotes}
                      onChange={(e) => setShowNotes(e.target.checked)}
                      className="h-4 w-4 accent-emerald-600"
                    />
                    {showNotes
                      ? lang === "id"
                        ? "Tampil di Dokumen"
                        : "Shown on Document"
                      : lang === "id"
                        ? "Sembunyikan"
                        : "Hidden"}
                  </label>
                </div>

                {showNotes && (
                  <div className="grid gap-3 pt-2">
                    <div>
                      <label className="text-xs font-medium text-zinc-500">
                        {lang === "id" ? "Judul Catatan" : "Note Heading"}
                      </label>
                      <input
                        value={notesTitle}
                        onChange={(e) => setNotesTitle(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-zinc-500">
                        {lang === "id" ? "Isi Catatan / Keterangan" : "Note Content"}
                      </label>
                      <textarea
                        rows={3}
                        value={notesBody}
                        onChange={(e) => setNotesBody(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {/* Preview Header Label when in Edit Mode */}
        {!previewMode && (
          <div className="flex items-center justify-between pt-2 print:hidden">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              {lang === "id" ? "Live Preview Dokumen A4" : "Live A4 Document Preview"}
            </span>
            <button
              type="button"
              onClick={() => setPreviewMode(true)}
              className="text-xs font-medium text-emerald-600 hover:underline dark:text-emerald-400"
            >
              {lang === "id" ? "Buka Mode Preview Penuh →" : "Open Full Print Preview →"}
            </button>
          </div>
        )}

        {/* ─── BRANDED PRINTABLE A4 DOCUMENT SHEET ─── */}
        <article className="printable-sheet overflow-hidden rounded-xl border border-zinc-200 bg-white text-zinc-900 shadow-lg print:rounded-none print:border-none print:shadow-none">
          {/* Top Emerald-Blue Accent Strip */}
          <div className="h-2 w-full bg-gradient-to-r from-zinc-950 via-emerald-600 to-blue-600" />

          {/* Branded Letterhead / Kop Surat */}
          <div className="flex flex-col justify-between gap-4 border-b border-zinc-200 bg-zinc-50 px-6 py-6 sm:flex-row sm:items-center sm:px-10">
            <div className="flex items-center gap-4">
              <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border-2 border-emerald-500 bg-zinc-950 text-lg font-bold tracking-tight text-white">
                AM
                <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
              </div>
              <div>
                <h2 className="text-lg font-bold tracking-tight text-zinc-950">
                  {contractorName}
                </h2>
                <p className="text-xs font-medium text-emerald-700">
                  IoT Engineer · DCIM &amp; Networking · Full-Stack Developer
                </p>
                <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-zinc-600">
                  <span className="inline-flex items-center gap-1">
                    <Mail className="h-3 w-3 text-emerald-600" />
                    alfimaulana2003@gmail.com
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Phone className="h-3 w-3 text-emerald-600" />
                    +62 831-1629-7507
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Globe className="h-3 w-3 text-emerald-600" />
                    github.com/AlfiMaulanaA
                  </span>
                </div>
              </div>
            </div>

            <div className="text-left sm:text-right">
              <span className="inline-block rounded-md bg-emerald-600 px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-white">
                {docTitles[activeTab].tag}
              </span>
              <div className="mt-1.5 font-mono text-xs font-semibold text-zinc-800">
                {docCode}
              </div>
              <div className="text-xs text-zinc-500">{docDate}</div>
            </div>
          </div>

          {/* Document Body */}
          <div className="space-y-6 px-6 py-7 sm:px-10 sm:py-8">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-zinc-950 sm:text-2xl">
                {docTitles[activeTab][lang]}
              </h2>
              <div className="mt-1.5 h-1 w-16 rounded-full bg-emerald-600" />
            </div>

            {/* Project & Client Summary Box */}
            <div className="grid gap-3 rounded-lg border border-emerald-200 bg-emerald-50/60 p-4 text-xs sm:grid-cols-2 sm:text-sm">
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-emerald-800">
                  {lang === "id" ? "Klien / Perusahaan" : "Client / Organization"}
                </span>
                <span className="font-semibold text-zinc-950">
                  {clientName} — {companyName}
                </span>
              </div>
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-emerald-800">
                  {lang === "id" ? "Nama Proyek" : "Project Title"}
                </span>
                <span className="font-semibold text-zinc-950">{projectTitle}</span>
              </div>
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-emerald-800">
                  {lang === "id" ? "Lingkup & Durasi" : "Scope & Timeline"}
                </span>
                <span className="text-zinc-800">
                  {scopeType} · {timeline}
                </span>
              </div>
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-emerald-800">
                  {lang === "id" ? "Nilai Kontrak" : "Contract Value"}
                </span>
                <span className="font-mono font-bold text-emerald-700">{fee}</span>
              </div>
            </div>

            {/* Tab-Specific Content */}
            {activeTab === "nda" && (
              <div className="space-y-4 text-sm leading-relaxed text-zinc-700">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border border-zinc-200 p-3.5">
                    <div className="text-xs font-bold uppercase text-zinc-500">
                      {lang === "id" ? "Pihak Pertama (Pemberi Informasi)" : "Disclosing Party"}
                    </div>
                    <div className="mt-1 font-semibold text-zinc-950">{clientName}</div>
                    <div className="text-xs text-zinc-600">
                      {clientRole} · {companyName}
                    </div>
                  </div>
                  <div className="rounded-lg border border-zinc-200 p-3.5">
                    <div className="text-xs font-bold uppercase text-zinc-500">
                      {lang === "id" ? "Pihak Kedua (Pelaksana)" : "Receiving Party"}
                    </div>
                    <div className="mt-1 font-semibold text-zinc-950">{contractorName}</div>
                    <div className="text-xs text-zinc-600">{contractorTitle}</div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <h3 className="font-semibold text-zinc-950">
                      1. {lang === "id" ? "Ruang Lingkup Informasi Rahasia" : "Confidential Information"}
                    </h3>
                    <p className="mt-1 whitespace-pre-line text-xs sm:text-sm">{ndaScopeBody}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-zinc-950">
                      2. {lang === "id" ? "Kewajiban & Masa Berlaku" : "Obligations & Term"}
                    </h3>
                    <p className="mt-1 whitespace-pre-line text-xs sm:text-sm">{ndaTermBody}</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "sow" && (
              <div className="space-y-5 text-sm text-zinc-700">
                <div>
                  <h3 className="mb-2 font-semibold text-zinc-950">
                    1. {lang === "id" ? "Deliverables (Hasil Kerja)" : "Key Deliverables"}
                  </h3>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {sowDeliverables.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 rounded-md border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-zinc-950">
                    2. {lang === "id" ? "Jadwal Milestone Pengerjaan" : "Project Milestones"}
                  </h3>
                  <div className="overflow-hidden rounded-lg border border-zinc-200">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-zinc-900 text-white">
                        <tr>
                          <th className="px-3 py-2.5 font-semibold">
                            {lang === "id" ? "Tahap" : "Phase"}
                          </th>
                          <th className="px-3 py-2.5 font-semibold">
                            {lang === "id" ? "Aktivitas Utama" : "Core Activities"}
                          </th>
                          <th className="px-3 py-2.5 font-semibold">
                            {lang === "id" ? "Target" : "Timeline"}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-200">
                        {sowMilestones.map((row, idx) => (
                          <tr key={idx} className={idx % 2 === 1 ? "bg-zinc-50" : ""}>
                            <td className="px-3 py-2.5 font-semibold text-emerald-700">
                              {row.phase}
                            </td>
                            <td className="px-3 py-2.5">{row.activity}</td>
                            <td className="px-3 py-2.5 font-mono">{row.target}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "spk" && (
              <div className="space-y-5 text-sm text-zinc-700">
                <div>
                  <h3 className="mb-2 font-semibold text-zinc-950">
                    1. {lang === "id" ? "Termin Pembayaran" : "Payment Schedule"}
                  </h3>
                  <div className="overflow-hidden rounded-lg border border-zinc-200">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-zinc-900 text-white">
                        <tr>
                          <th className="px-3 py-2.5 font-semibold">
                            {lang === "id" ? "Termin" : "Term"}
                          </th>
                          <th className="px-3 py-2.5 font-semibold">
                            {lang === "id" ? "Porsi" : "Share"}
                          </th>
                          <th className="px-3 py-2.5 font-semibold">
                            {lang === "id" ? "Keterangan" : "Milestone Trigger"}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-200">
                        {spkPayments.map((row, idx) => (
                          <tr key={idx} className={idx % 2 === 1 ? "bg-zinc-50" : ""}>
                            <td className="px-3 py-2.5 font-semibold">{row.term}</td>
                            <td className="px-3 py-2.5 font-mono font-bold text-emerald-700">
                              {row.portion}
                            </td>
                            <td className="px-3 py-2.5">{row.note}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                <div className="rounded-lg border border-blue-200 bg-blue-50/60 p-4 text-xs">
                  <span className="font-bold text-blue-900">
                    {lang === "id"
                      ? "Garansi & Hak Kekayaan Intelektual (IP):"
                      : "Warranty & Intellectual Property:"}
                  </span>{" "}
                  <span className="whitespace-pre-line">{spkWarrantyBody}</span>
                </div>
              </div>
            )}

            {activeTab === "bast" && (
              <div className="space-y-4 text-sm text-zinc-700">
                <p className="whitespace-pre-line text-xs sm:text-sm">{bastIntro}</p>
                <div className="overflow-hidden rounded-lg border border-zinc-200">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-zinc-900 text-white">
                      <tr>
                        <th className="px-3 py-2.5 font-semibold">No</th>
                        <th className="px-3 py-2.5 font-semibold">
                          {lang === "id" ? "Item Serah Terima" : "Handover Item"}
                        </th>
                        <th className="px-3 py-2.5 font-semibold">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-200">
                      {bastItems.map((row, idx) => (
                        <tr key={idx} className={idx % 2 === 1 ? "bg-zinc-50" : ""}>
                          <td className="px-3 py-2.5 font-mono">{idx + 1}</td>
                          <td className="px-3 py-2.5">{row.item}</td>
                          <td className="px-3 py-2.5">
                            <span className="rounded bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-800">
                              {row.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Optional Notes Block */}
            {showNotes && notesBody.trim() && (
              <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 text-xs text-zinc-700">
                <h3 className="mb-1.5 font-semibold text-zinc-950">{notesTitle}</h3>
                <p className="whitespace-pre-line leading-relaxed">{notesBody}</p>
              </div>
            )}

            {/* Signature Block */}
            <div className="grid gap-8 border-t border-zinc-200 pt-6 text-xs sm:grid-cols-2">
              <div>
                <p className="font-semibold text-zinc-500">
                  {lang === "id" ? "Pihak Pertama (Klien)" : "Client / Authorized Signatory"}
                </p>
                <div className="mt-14 border-b border-zinc-400 pb-1 font-semibold text-zinc-950">
                  {clientName}
                </div>
                <p className="mt-1 text-zinc-500">
                  {clientRole} · {companyName}
                </p>
              </div>
              <div>
                <p className="font-semibold text-zinc-500">
                  {lang === "id" ? "Pihak Kedua (Pelaksana)" : "Contractor / Engineer"}
                </p>
                <div className="mt-14 border-b border-zinc-400 pb-1 font-semibold text-zinc-950">
                  {contractorName}
                </div>
                <p className="mt-1 text-zinc-500">{contractorTitle}</p>
              </div>
            </div>
          </div>
        </article>
      </div>

      <style jsx global>{`
        .printable-sheet h1,
        .printable-sheet h2,
        .printable-sheet h3,
        .printable-sheet h4 {
          color: #09090b !important;
        }
        @media print {
          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          @page {
            size: A4;
            margin: 12mm;
          }
        }
      `}</style>
    </main>
  );
}
