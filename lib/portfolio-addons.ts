export type Lang = "en" | "id";

export interface LocalizedText {
  en: string;
  id: string;
}

export function tx(text: LocalizedText, lang: Lang): string {
  return text[lang];
}

export interface LatestProject {
  slug: string;
  category: string;
  title: LocalizedText;
  description: LocalizedText;
  stack: string[];
}

export const LATEST_PROJECTS: LatestProject[] = [
  {
    slug: "yolo-press-brake",
    category: "AI Vision / K3 Safety",
    title: {
      en: "YOLO Hydraulic Press Brake Safety",
      id: "Sistem Keselamatan Press Brake (YOLO)",
    },
    description: {
      en: "Real-time computer vision safety system detecting operator hands near hydraulic press brake danger zones with interlock alerts.",
      id: "Sistem keselamatan K3 berbasis computer vision untuk mendeteksi tangan operator di zona berbahaya mesin press brake secara real-time.",
    },
    stack: ["Python", "YOLO", "FastAPI", "Docker"],
  },
  {
    slug: "25ch-cctv-tracking",
    category: "AI Vision / Surveillance",
    title: {
      en: "AI-Powered 25-Ch CCTV Human Tracking",
      id: "AI Tracking Manusia 25-Channel CCTV",
    },
    description: {
      en: "Multi-camera office vision platform handling 25 RTSP streams, cross-camera handoffs, and zone occupancy analytics.",
      id: "Platform vision multi-kamera yang menangani 25 stream RTSP, handoff antar kamera, dan analitik okupansi ruangan.",
    },
    stack: ["Python", "go2rtc", "Next.js", "Docker", "Caddy"],
  },
  {
    slug: "esp32-wireless-usb",
    category: "Hardware IoT / CNC",
    title: {
      en: "ESP32-S3 Wireless USB CNC Uploader",
      id: "ESP32-S3 Wireless USB Emulator CNC",
    },
    description: {
      en: "Wireless USB flashdrive emulator enabling engineers to send G-Code files over Wi-Fi directly to CNC laser machines.",
      id: "Emulator flashdisk USB nirkabel berbasis ESP32-S3 untuk mengirim file G-Code lewat Wi-Fi langsung ke mesin CNC laser.",
    },
    stack: ["ESP32-S3", "USB MSC", "OTA G-Code", "C/C++"],
  },
  {
    slug: "docsms",
    category: "Enterprise / IoT Docs",
    title: {
      en: "DocsMS — IoT Document Management",
      id: "DocsMS — Manajemen Dokumen IoT",
    },
    description: {
      en: "Document Management System for GSPE IoT product manuals, firmware releases, and scheduled encrypted archive backups.",
      id: "Sistem manajemen dokumen khusus produk IoT GSPE untuk manual teknis, rilis firmware, dan backup arsip terjadwal.",
    },
    stack: ["Next.js 14", "PostgreSQL", "Prisma", "Docker"],
  },
  {
    slug: "hris-app",
    category: "Enterprise Monorepo",
    title: {
      en: "HRIS-App Enterprise Monorepo",
      id: "HRIS-App Monorepo Enterprise",
    },
    description: {
      en: "Integrated Human Resource Information System & Payroll platform built on a Turborepo + pnpm monorepo architecture.",
      id: "Aplikasi Human Resource Information System & Payroll terintegrasi dengan arsitektur monorepo Turborepo dan pnpm.",
    },
    stack: ["TypeScript", "Turborepo", "pnpm", "Vitest", "Docker"],
  },
  {
    slug: "nexabrick-dcim",
    category: "Data Center / DCIM",
    title: {
      en: "NexaBrick DCIM & 3D ATS Panel",
      id: "NexaBrick DCIM & Panel ATS 3D",
    },
    description: {
      en: "Modular DCIM ecosystem with NanoPi edge nodes, RS485 DALY BMS monitoring, licensing service, and 3D ATS web visualization.",
      id: "Ekosistem DCIM modular dengan node edge NanoPi, monitoring baterai RS485 DALY BMS, layanan lisensi, dan visualisasi panel ATS 3D.",
    },
    stack: ["Node.js", "Flutter", "RS485 Modbus", "Three.js", "Docker"],
  },
];

export interface FreelancePackage {
  id: string;
  badge: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  deliverables: LocalizedText[];
  whatsappPrefill: string;
}

export const FREELANCE_PACKAGES: FreelancePackage[] = [
  {
    id: "iot-hardware",
    badge: { en: "Hardware & Firmware", id: "Hardware & Firmware" },
    title: {
      en: "Hardware & Firmware IoT",
      id: "Hardware & Firmware IoT",
    },
    description: {
      en: "End-to-end embedded prototyping, custom firmware, and industrial sensor-to-cloud telemetry.",
      id: "Prototyping embedded end-to-end, firmware kustom, dan telemetri sensor industri ke cloud atau broker lokal.",
    },
    deliverables: [
      { en: "ESP32 / ESP32-S3 / NanoPi firmware", id: "Firmware ESP32 / ESP32-S3 / NanoPi" },
      { en: "Modbus TCP/RTU, RS485, MQTT & BACnet", id: "Integrasi Modbus TCP/RTU, RS485, MQTT & BACnet" },
      { en: "Wiring diagram, BOM & field testing", id: "Diagram wiring, BOM & uji lapangan" },
    ],
    whatsappPrefill: "Halo Alfi, saya ingin diskusi proyek Freelance Hardware & Firmware IoT.",
  },
  {
    id: "dcim-networking",
    badge: { en: "Data Center & Network", id: "Data Center & Jaringan" },
    title: {
      en: "Data Center & Networking Relations",
      id: "Solusi Data Center & Jaringan",
    },
    description: {
      en: "Monitoring dashboards for containment/DCIM, industrial telemetry, and secure site-to-site networking.",
      id: "Dashboard monitoring containment/DCIM, telemetri industri, serta infrastruktur jaringan & VPN tunnel yang aman.",
    },
    deliverables: [
      { en: "DCIM, Containment & BMS monitoring UI", id: "Dashboard DCIM, Containment & BMS" },
      { en: "MikroTik routing, VLAN & VPN (WireGuard/OpenVPN/Tailscale)", id: "Routing MikroTik, VLAN & VPN (WireGuard/OpenVPN/Tailscale)" },
      { en: "Docker / Kubernetes deployment & Prometheus", id: "Deployment Docker / Kubernetes & Prometheus" },
    ],
    whatsappPrefill: "Halo Alfi, saya tertarik konsultasi solusi Data Center / Networking.",
  },
  {
    id: "fullstack-enterprise",
    badge: { en: "Software Development", id: "Software Development" },
    title: {
      en: "Full-Stack Web & Enterprise Systems",
      id: "Web Full-Stack & Sistem Enterprise",
    },
    description: {
      en: "Custom business web apps, internal operational tools, and AI-assisted workflows ready for production.",
      id: "Aplikasi web bisnis kustom, sistem operasional internal, dan workflow berbasis AI siap produksi.",
    },
    deliverables: [
      { en: "Next.js, TypeScript, Tailwind & Prisma", id: "Next.js, TypeScript, Tailwind & Prisma" },
      { en: "RBAC, 2FA Auth, Audit Trail & PostgreSQL", id: "RBAC, Auth 2FA, Audit Trail & PostgreSQL" },
      { en: "CI/CD pipeline & containerized hosting", id: "Pipeline CI/CD & hosting berbasis container" },
    ],
    whatsappPrefill: "Halo Alfi, saya ingin konsultasi proyek Freelance Software Development.",
  },
];

export const QA_CHIPS: Record<Lang, string[]> = {
  en: [
    "What industrial & networking protocols does Alfi know?",
    "Has Alfi built Computer Vision systems?",
    "What Data Center projects has Alfi delivered?",
    "How do I hire Alfi for freelance?",
  ],
  id: [
    "Protokol industri & networking apa yang dikuasai?",
    "Pernah buat sistem Computer Vision?",
    "Proyek Data Center apa saja yang pernah dibuat?",
    "Bagaimana cara hire Alfi untuk freelance?",
  ],
};

const QA_RULES: Array<{
  keywords: string[];
  answer: LocalizedText;
}> = [
  {
    keywords: ["freelance", "hire", "jasa", "kontak", "contact", "whatsapp", "email", "konsultasi"],
    answer: {
      en: "Alfi is open for Freelance Software Development & Hardware IoT projects! Reach out via WhatsApp (+62 831-1629-7507) or email alfimaulana2003@gmail.com.",
      id: "Alfi terbuka untuk proyek Freelance Software Development & Hardware IoT! Hubungi langsung via WhatsApp (+62 831-1629-7507) atau email alfimaulana2003@gmail.com.",
    },
  },
  {
    keywords: ["network", "networking", "mikrotik", "vpn", "wireguard", "openvpn", "tailscale", "vlan", "jaringan"],
    answer: {
      en: "In Networking & Infrastructure, Alfi works with MikroTik routing/labs, VLANs, VPN tunneling (OpenVPN, WireGuard, Tailscale), Docker/Kubernetes networking, and Caddy/Nginx reverse proxies.",
      id: "Di bidang Networking & Infrastruktur, Alfi berpengalaman dengan routing MikroTik, VLAN, VPN tunnel (OpenVPN, WireGuard, Tailscale), jaringan Docker/Kubernetes, serta reverse proxy Caddy/Nginx.",
    },
  },
  {
    keywords: ["datacenter", "data", "center", "dcim", "containment", "nexabrick", "bms", "modbus", "bacnet", "snmp", "protokol", "protocol"],
    answer: {
      en: "Alfi has hands-on Data Center Relations & DCIM experience: Smart Containment V2.0, NexaBrick DCIM & 3D ATS Panel, RS485 DALY Lithium BMS, plus Modbus TCP/RTU, BACnet, SNMP v3, and MQTT protocols.",
      id: "Alfi berpengalaman langsung di Data Center Relations & DCIM: Smart Containment V2.0, NexaBrick DCIM & Panel ATS 3D, RS485 DALY Lithium BMS, serta protokol Modbus TCP/RTU, BACnet, SNMP v3, dan MQTT.",
    },
  },
  {
    keywords: ["vision", "yolo", "cctv", "kamera", "camera", "press", "brake", "ai", "computer"],
    answer: {
      en: "Yes! Alfi built an AI-Powered 25-Ch CCTV Human Tracking platform (Python + go2rtc) and a YOLO Hydraulic Press Brake Safety system for real-time operator hand detection.",
      id: "Pernah! Alfi membangun platform AI Tracking Manusia 25-Channel CCTV (Python + go2rtc) serta sistem keselamatan Hydraulic Press Brake berbasis YOLO untuk deteksi tangan operator real-time.",
    },
  },
  {
    keywords: ["iot", "esp32", "uwb", "mqtt", "ir", "cnc", "firmware", "hardware"],
    answer: {
      en: "On the IoT & Hardware side, Alfi delivered Indoor Tracking UWB (AP-TWR), ESP32-S3 Wireless USB CNC Uploader, Universal Smart IR local MQTT firmware, and the MQTT Data Generator stack.",
      id: "Di bidang IoT & Hardware, Alfi mengerjakan Indoor Tracking UWB (AP-TWR), ESP32-S3 Wireless USB CNC Uploader, firmware lokal MQTT Universal Smart IR, dan MQTT Data Generator.",
    },
  },
  {
    keywords: ["web", "software", "enterprise", "docsms", "hris", "promise", "nextjs", "prisma"],
    answer: {
      en: "On the software side, Alfi built PROMISE (Procurement Monitoring), DocsMS (IoT Document Management), HRIS-App monorepo, InvenTra, and Guest Access Control with Next.js, TypeScript, Prisma, and PostgreSQL.",
      id: "Di sisi software enterprise, Alfi membangun PROMISE (Monitoring Pengadaan), DocsMS (Manajemen Dokumen IoT), monorepo HRIS-App, InvenTra, dan Guest Access Control dengan Next.js, TypeScript, Prisma, dan PostgreSQL.",
    },
  },
];

export function answerAlfiQuestion(query: string, lang: Lang): string {
  const tokens = query
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter((tok) => tok.length >= 2);

  if (tokens.length === 0) {
    return lang === "en"
      ? "Ask me about Alfi's IoT hardware, Data Center & Networking experience, AI Vision projects, or freelance availability!"
      : "Tanyakan tentang proyek IoT hardware, pengalaman Data Center & Networking, proyek AI Vision, atau layanan freelance Alfi!";
  }

  let bestScore = 0;
  let bestAnswer: LocalizedText | null = null;

  for (const rule of QA_RULES) {
    let score = 0;
    for (const tok of tokens) {
      if (rule.keywords.some((kw) => kw === tok || (tok.length >= 3 && (kw.includes(tok) || tok.includes(kw))))) {
        score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestAnswer = rule.answer;
    }
  }

  if (bestAnswer) {
    return tx(bestAnswer, lang);
  }

  return lang === "en"
    ? "I didn't find an exact match. Try asking about Modbus/MQTT, Data Center DCIM, MikroTik/VPN networking, YOLO Computer Vision, or Freelance contact!"
    : "Belum ketemu jawaban persisnya. Coba tanya soal Modbus/MQTT, Data Center DCIM, jaringan MikroTik/VPN, Computer Vision YOLO, atau kontak Freelance!";
}

export const METRICS_BILINGUAL: Array<{ value: string; label: LocalizedText }> = [
  { value: "25+", label: { en: "Delivered projects", id: "Proyek selesai" } },
  { value: "5+", label: { en: "Years engineering", id: "Tahun pengalaman" } },
  { value: "100+", label: { en: "Client interactions", id: "Interaksi klien" } },
  { value: "26", label: { en: "Mapped skill areas", id: "Bidang keahlian" } },
];

export const SELECTED_WORKS_COPY: Record<
  string,
  { type: LocalizedText; description: LocalizedText }
> = {
  "PROMIE - Procurement Management System": {
    type: { en: "Procurement Platform", id: "Platform Pengadaan" },
    description: {
      en: "Procurement management interface for handling purchasing workflows, request tracking, vendor coordination, and approval visibility.",
      id: "Antarmuka manajemen pengadaan untuk alur pembelian, pelacakan permintaan, koordinasi vendor, dan persetujuan.",
    },
  },
  "Document Management System": {
    type: { en: "Enterprise Web App", id: "Aplikasi Web Enterprise" },
    description: {
      en: "Document workflow interface for organizing, tracking, and managing operational files in a structured business system.",
      id: "Sistem pengelolaan dokumen operasional untuk menyusun, melacak, dan mengarsipkan file bisnis secara terstruktur.",
    },
  },
  "Indoor Tracking APTWR - UWB": {
    type: { en: "Indoor Positioning", id: "Pelacakan Posisi Dalam Ruang" },
    description: {
      en: "UWB-based indoor tracking interface for visualizing device position, zone activity, and realtime asset movement.",
      id: "Antarmuka pelacakan indoor berbasis UWB untuk memvisualisasikan posisi perangkat, aktivitas zona, dan pergerakan aset real-time.",
    },
  },
  "Containment Monitoring": {
    type: { en: "Data Center IoT", id: "IoT Data Center" },
    description: {
      en: "Monitoring interface for containment environments with operational status, hardware signals, and field-ready dashboards.",
      id: "Dashboard monitoring containment data center dengan status operasional, sinyal hardware, dan telemetri lapangan.",
    },
  },
  "WatchPoint (WP)": {
    type: { en: "AI Security & Tracking", id: "AI Keamanan & Pelacakan" },
    description: {
      en: "Multi-camera Face Recognition & Smart Tracking platform with RetinaFace + ArcFace 512-d side-angle AI, RTSP CCTV patrol, and Webhook/MQTT alerts.",
      id: "Platform Face Recognition & Smart Tracking multi-kamera dengan AI RetinaFace + ArcFace 512-d sudut samping, patroli CCTV RTSP, dan notifikasi Webhook/MQTT.",
    },
  },
  "PlanBox": {
    type: { en: "Productivity Workspace", id: "Workspace Produktivitas" },
    description: {
      en: "Self-hosted project workspace combining Kanban, Todo List, Notes, Timeline (Gantt Chart), 4-tier RBAC, and custom Telegram bot reminders.",
      id: "Workspace proyek self-hosted yang menggabungkan Kanban, Todo List, Notes, Timeline (Gantt Chart), RBAC 4-level, dan pengingat bot Telegram.",
    },
  },
  "POS Simple": {
    type: { en: "Business Application", id: "Aplikasi Bisnis" },
    description: {
      en: "Flexible Point-of-Sale web app for warung and small eateries supporting local SQLite & hosted PostgreSQL, open bills, shifts, and Telegram alerts.",
      id: "Aplikasi kasir (POS) fleksibel untuk warung & tempat makan, mendukung SQLite lokal & PostgreSQL hosted, open bill, shift, dan notifikasi Telegram.",
    },
  },
  "Storis": {
    type: { en: "Personal NAS Workspace", id: "Workspace NAS Pribadi" },
    description: {
      en: "Lightweight single-owner Network Attached Storage (NAS) web app with a Drive-inspired UI, disk storage, share links, and SQLite metadata.",
      id: "Aplikasi web NAS pribadi ringan bergaya Drive untuk LAN/server pribadi dengan penyimpanan disk langsung, tautan berbagi, dan metadata SQLite.",
    },
  },
  "Landing Experience": {
    type: { en: "Product Interface", id: "Antarmuka Produk" },
    description: {
      en: "Polished landing page interface used as a front door for products, portfolios, or technical service offerings.",
      id: "Halaman landing modern sebagai gerbang utama untuk produk, portofolio, maupun layanan teknis.",
    },
  },
};

export const CAPABILITIES_BILINGUAL: Array<{
  title: LocalizedText;
  description: LocalizedText;
  points: LocalizedText[];
}> = [
  {
    title: { en: "IoT System Development", id: "Pengembangan Sistem IoT" },
    description: {
      en: "Sensor integration, gateways, realtime telemetry, and dashboards for industrial and smart environments.",
      id: "Integrasi sensor, gateway, telemetri real-time, dan dashboard untuk lingkungan industri maupun pintar.",
    },
    points: [
      { en: "Hardware-software integration", id: "Integrasi hardware & software" },
      { en: "MQTT and realtime data", id: "MQTT dan data real-time" },
      { en: "Monitoring dashboards", id: "Dashboard monitoring" },
    ],
  },
  {
    title: { en: "Web & Mobile Development", id: "Pengembangan Web & Mobile" },
    description: {
      en: "Responsive web and cross-platform mobile applications with clear architecture, API integration, and maintainable systems.",
      id: "Aplikasi web responsif dan mobile lintas platform dengan arsitektur jelas, integrasi API, dan mudah dirawat.",
    },
    points: [
      { en: "React, Next.js & Flutter", id: "React, Next.js & Flutter" },
      { en: "TypeScript and REST APIs", id: "TypeScript dan REST API" },
      { en: "Database-backed workflows", id: "Alur kerja berbasis database" },
    ],
  },
  {
    title: { en: "Industrial Automation", id: "Otomasi Industri" },
    description: {
      en: "Automation foundations from PLC, SCADA, HMI, wiring, and field troubleshooting for operational systems.",
      id: "Fondasi otomasi mulai dari PLC, SCADA, HMI, wiring listrik, hingga troubleshooting lapangan.",
    },
    points: [
      { en: "PLC and HMI workflows", id: "Alur kerja PLC dan HMI" },
      { en: "Electrical systems", id: "Sistem kelistrikan" },
      { en: "Control system support", id: "Dukungan sistem kontrol" },
    ],
  },
  {
    title: { en: "Networking & Data Center Relations", id: "Jaringan & Relasi Data Center" },
    description: {
      en: "Infrastructure connectivity, VPN tunneling, and Data Center DCIM/containment coordination for reliable operations.",
      id: "Konektivitas infrastruktur, VPN tunneling, serta koordinasi DCIM/containment Data Center yang andal.",
    },
    points: [
      {
        en: "MikroTik routing, VLAN & VPN (WireGuard/OpenVPN)",
        id: "Routing MikroTik, VLAN & VPN (WireGuard/OpenVPN)",
      },
      {
        en: "Data Center Containment, BMS & Rack Telemetry",
        id: "Containment Data Center, BMS & Telemetri Rak",
      },
      {
        en: "Modbus TCP, BACnet, SNMP v3 & Docker/K8s",
        id: "Modbus TCP, BACnet, SNMP v3 & Docker/K8s",
      },
    ],
  },
];

export const EXPERIENCES_BILINGUAL: Array<{
  role: LocalizedText;
  company: string;
  period: LocalizedText;
  description: LocalizedText;
}> = [
  {
    role: {
      en: "Lead, IoT Department / Software Engineer",
      id: "Lead Departemen IoT / Software Engineer",
    },
    company: "PT Graha Sumber Prima Elektronik",
    period: { en: "2022 - Present", id: "2022 - Sekarang" },
    description: {
      en: "Leading IoT software development, system architecture, hardware-software integration, and solution delivery for operational environments.",
      id: "Memimpin pengembangan software IoT, arsitektur sistem, integrasi hardware-software, serta implementasi solusi operasional.",
    },
  },
  {
    role: {
      en: "Data Center Relations & Infrastructure Contributor",
      id: "Kontributor Relasi & Infrastruktur Data Center",
    },
    company: "Containment Systems, DCIM & Networking",
    period: { en: "Project Experience", id: "Pengalaman Proyek" },
    description: {
      en: "Hands-on experience across data center operations, containment monitoring, lithium battery BMS, MikroTik networking, and VPN tunnel integration.",
      id: "Pengalaman langsung pada operasional data center, monitoring containment, BMS baterai lithium, jaringan MikroTik, dan integrasi VPN tunnel.",
    },
  },
  {
    role: {
      en: "Warehouse Operations Intern",
      id: "Magang Operasional Gudang",
    },
    company: "PT Gajah Tunggal",
    period: { en: "Internship", id: "Magang" },
    description: {
      en: "Supported logistics and administrative processes, building practical awareness of operational workflows.",
      id: "Mendukung proses logistik dan administrasi, membangun pemahaman praktis alur kerja operasional.",
    },
  },
];

export const EDUCATION_BILINGUAL: Array<{
  school: string;
  period: LocalizedText;
  focus: LocalizedText;
}> = [
  {
    school: "Vocational High School State 1 Cimahi (SMKN 1 Cimahi)",
    period: { en: "2018 - 2022", id: "2018 - 2022" },
    focus: {
      en: "Industrial Automation Engineering: PLC, electrical systems, and SCADA.",
      id: "Teknik Otomasi Industri: PLC, sistem kelistrikan, dan SCADA.",
    },
  },
  {
    school: "South Tangerang Institute of Technology (ITTS)",
    period: { en: "2023 - Present", id: "2023 - Sekarang" },
    focus: {
      en: "Information Systems: software development and architecture.",
      id: "Sistem Informasi: pengembangan dan arsitektur perangkat lunak.",
    },
  },
];
