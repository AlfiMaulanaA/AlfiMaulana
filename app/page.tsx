"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import {
  ArrowUpRight,
  Award,
  Building2,
  Calendar,
  CheckCircle2,
  Code2,
  Cpu,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  GitFork,
  Mail,
  MapPin,
  Menu,
  Moon,
  Network,
  Phone,
  ShieldCheck,
  Star,
  Sun,
  Wrench,
  X,
} from "lucide-react";
import {
  SiAmazonwebservices,
  SiC,
  SiCplusplus,
  SiDocker,
  SiDotnet,
  SiFlutter,
  SiJavascript,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSharp,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
} from "react-icons/si";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { SmartQaWidget } from "@/components/smart-qa-widget";
import { ErgonomicDesk3D } from "@/components/ergonomic-desk-3d";
import {
  CAPABILITIES_BILINGUAL,
  EDUCATION_BILINGUAL,
  EXPERIENCES_BILINGUAL,
  FREELANCE_PACKAGES,
  LATEST_PROJECTS,
  METRICS_BILINGUAL,
  SELECTED_WORKS_COPY,
  tx,
  type Lang,
} from "@/lib/portfolio-addons";

const UwbIsometricSim = dynamic(
  () => import("@/components/uwb-isometric-sim").then((m) => m.UwbIsometricSim),
  { ssr: false },
);

const ContainmentDigitalTwinSim = dynamic(
  () =>
    import("@/components/containment-digital-twin-sim").then(
      (m) => m.ContainmentDigitalTwinSim,
    ),
  { ssr: false },
);

const BiometricDoorSim = dynamic(
  () => import("@/components/biometric-door-sim").then((m) => m.BiometricDoorSim),
  { ssr: false },
);

const navItems = [
  { label: { en: "Work", id: "Proyek" }, href: "#work" },
  { label: { en: "Freelance", id: "Freelance" }, href: "#freelance" },
  { label: { en: "GitHub", id: "GitHub" }, href: "#github" },
  { label: { en: "Capabilities", id: "Kapabilitas" }, href: "#capabilities" },
  { label: { en: "Experience", id: "Pengalaman" }, href: "#experience" },
  { label: { en: "Skills", id: "Keahlian" }, href: "#skills" },
  { label: { en: "Contact", id: "Kontak" }, href: "#contact" },
];

const metrics = [
  { value: "25+", label: "Delivered projects" },
  { value: "5+", label: "Years engineering" },
  { value: "100+", label: "Client interactions" },
  { value: "26", label: "Mapped skill areas" },
];

const selectedWorks = [
  {
    title: "PROMIE - Procurement Management System",
    type: "Procurement Platform",
    description:
      "Procurement management interface for handling purchasing workflows, request tracking, vendor coordination, and approval visibility.",
    image: "/images/Promise.png",
    tags: ["Procurement", "Management", "Workflow"],
    href: "https://github.com/AlfiMaulanaA",
  },
  {
    title: "Document Management System",
    type: "Enterprise Web App",
    description:
      "Document workflow interface for organizing, tracking, and managing operational files in a structured business system.",
    image: "/images/DocumentManagementSystem.png",
    tags: ["Document", "Workflow", "Dashboard"],
    href: "https://github.com/AlfiMaulanaA",
  },
  {
    title: "Indoor Tracking APTWR - UWB",
    type: "Indoor Positioning",
    description:
      "UWB-based indoor tracking interface for visualizing device position, zone activity, and realtime asset movement.",
    image: "/images/IndoorTrackingAPTWR-UWB.png",
    tags: ["UWB", "IoT", "Tracking"],
    href: "https://github.com/AlfiMaulanaA",
  },
  {
    title: "Containment Monitoring",
    type: "Data Center IoT",
    description:
      "Monitoring interface for containment environments with operational status, hardware signals, and field-ready dashboards.",
    image: "/images/Containment.png",
    tags: ["IoT", "Dashboard", "Monitoring"],
    href: "https://github.com/AlfiMaulanaA/Palm-Containment",
  },
  {
    title: "WatchPoint (WP)",
    type: "AI Security & Tracking",
    description:
      "Multi-camera Face Recognition & Smart Tracking platform with RetinaFace + ArcFace 512-d side-angle AI, RTSP CCTV patrol, and Webhook/MQTT alerts.",
    image: "/images/WatchPoint.png",
    tags: ["Next.js", "InsightFace", "RTSP/MQTT"],
    href: "https://github.com/AlfiMaulanaA/WacthPoint",
  },
  {
    title: "PlanBox",
    type: "Productivity Workspace",
    description:
      "Self-hosted project workspace combining Kanban, Todo List, Notes, Timeline (Gantt Chart), 4-tier RBAC, and custom Telegram bot reminders.",
    image: "/images/PlanBox.png",
    tags: ["Kanban", "Gantt", "Telegram Bot"],
    href: "https://github.com/AlfiMaulanaA/PlanBox",
  },
  {
    title: "POS Simple",
    type: "Business Application",
    description:
      "Flexible Point-of-Sale web app for warung and small eateries supporting local SQLite & hosted PostgreSQL, open bills, shifts, and Telegram alerts.",
    image: "/images/POS-Simple.png",
    tags: ["Next.js", "SQLite/PG", "POS"],
    href: "https://github.com/AlfiMaulanaA/Simple-POS",
  },
  {
    title: "Storis",
    type: "Personal NAS Workspace",
    description:
      "Lightweight single-owner Network Attached Storage (NAS) web app with a Drive-inspired UI, disk storage, share links, and SQLite metadata.",
    image: "/images/Storis.png",
    tags: ["NAS", "SQLite", "Self-Hosted"],
    href: "https://github.com/AlfiMaulanaA/Storis",
  },
  {
    title: "Landing Experience",
    type: "Product Interface",
    description:
      "Polished landing page interface used as a front door for products, portfolios, or technical service offerings.",
    image: "/images/Landing.png",
    tags: ["Frontend", "Responsive", "Design"],
    href: "https://github.com/AlfiMaulanaA/Portofolio-Alfi-Maulana",
  },
];

const capabilities = [
  {
    icon: Cpu,
    title: "IoT System Development",
    description:
      "Sensor integration, gateways, realtime telemetry, and dashboards for industrial and smart environments.",
    points: ["Hardware-software integration", "MQTT and realtime data", "Monitoring dashboards"],
  },
  {
    icon: Code2,
    title: "Web & Mobile Development",
    description:
      "Responsive web and cross-platform mobile applications with clear architecture, API integration, and maintainable systems.",
    points: ["React, Next.js & Flutter", "TypeScript and REST APIs", "Database-backed workflows"],
  },
  {
    icon: Wrench,
    title: "Industrial Automation",
    description:
      "Automation foundations from PLC, SCADA, HMI, wiring, and field troubleshooting for operational systems.",
    points: ["PLC and HMI workflows", "Electrical systems", "Control system support"],
  },
  {
    icon: Network,
    title: "Networking & Data Center Relations",
    description:
      "Infrastructure connectivity, VPN tunneling, and Data Center DCIM/containment coordination for reliable operations.",
    points: [
      "MikroTik routing, VLAN & VPN (WireGuard/OpenVPN)",
      "Data Center Containment, BMS & Rack Telemetry",
      "Modbus TCP, BACnet, SNMP v3 & Docker/K8s",
    ],
  },
];

const experiences = [
  {
    role: "Lead, IoT Department / Software Engineer",
    company: "PT Graha Sumber Prima Elektronik",
    period: "2022 - Present",
    description:
      "Leading IoT software development, system architecture, hardware-software integration, and solution delivery for operational environments.",
  },
  {
    role: "Data Center Relations & Infrastructure Contributor",
    company: "Containment Systems, DCIM & Networking",
    period: "Project Experience",
    description:
      "Hands-on experience across data center operations, containment monitoring, lithium battery BMS, MikroTik networking, and VPN tunnel integration.",
  },
  {
    role: "Warehouse Operations Intern",
    company: "PT Gajah Tunggal",
    period: "Internship",
    description:
      "Supported logistics and administrative processes, building practical awareness of operational workflows.",
  },
];

const education = [
  {
    school: "Vocational High School State 1 Cimahi",
    period: "2018 - 2022",
    focus: "Industrial Automation Engineering: PLC, electrical systems, and SCADA.",
  },
  {
    school: "South Tangerang Institute of Technology",
    period: "2023 - Present",
    focus: "Information Systems: software development and architecture.",
  },
];

const technicalSkills = [
  { name: "React", value: 90, icon: SiReact },
  { name: "Next.js", value: 85, icon: SiNextdotjs },
  { name: "TypeScript", value: 80, icon: SiTypescript },
  { name: "JavaScript", value: 85, icon: SiJavascript },
  { name: "Node.js", value: 75, icon: SiNodedotjs },
  { name: "Python", value: 85, icon: SiPython },
  { name: "C#", value: 80, icon: SiSharp },
  { name: ".NET", value: 85, icon: SiDotnet },
  { name: "PostgreSQL", value: 70, icon: SiPostgresql },
  { name: "AWS", value: 65, icon: SiAmazonwebservices },
  { name: "C", value: 70, icon: SiC },
  { name: "C++", value: 75, icon: SiCplusplus },
  { name: "Flutter", value: 65, icon: SiFlutter },
  { name: "Tailwind CSS", value: 90, icon: SiTailwindcss },
  { name: "Three.js", value: 80, icon: SiThreedotjs },
  { name: "Docker", value: 85, icon: SiDocker },
];

const engineeringSkills = [
  "PLC",
  "HMI",
  "Electrical",
  "MikroTik Networking",
  "VPN (WireGuard / OpenVPN / Tailscale)",
  "Data Center DCIM & Containment",
  "Modbus / BACnet / SNMP",
  "Docker & Kubernetes",
  "Hardware",
  "Technical Drawing",
  "Wiring",
  "Measuring Electrical Tools",
  "English",
  "Indonesian",
];

const certificates = [
  {
    title: "Raspberry Pi Certificate",
    issuer: "Johns Hopkins University",
    image: "/certificate/image/RaspberyPi Johns Hopkins University.jpeg",
    href: "https://coursera.org/share/f7cb3bef6f7d3456b602425de5a2a36d",
  },
  {
    title: "Cyber Security Certificate",
    issuer: "Google",
    image: "/certificate/image/CyberSecuriity.jpeg",
    href: "https://coursera.org/share/62a32afce41e0f8325632a0a3eb1c0ea",
  },
  {
    title: "UX Designer Certificate",
    issuer: "Google",
    image: "/certificate/image/UX Designer Google.jpeg",
    href: "https://coursera.org/share/3c65b6d4add64d427e8d9cafe17b5a68",
  },
  {
    title: "Computer Vision Azure Cognitive Service",
    issuer: "Microsoft",
    image: "/certificate/image/Computer Vision Azure Cognitive Service MIcrosoft.jpeg",
    href: "https://coursera.org/share/08555c8c95a622a87305b1e700fe203e",
  },
  {
    title: "Azure IoT Hub Certificate",
    issuer: "Coursera",
    image: "/certificate/image/Azure_IOT_HUB_Coursera.jpeg",
    href: "https://coursera.org/share/2fa261f01fdc698d3a269a8fb4b8a00f",
  },
];

const repositories = [
  ["QuickBom", "TypeScript", "https://github.com/AlfiMaulanaA/QuickBom"],
  ["KiniBusApps", "Java", "https://github.com/AlfiMaulanaA/KiniBusApps"],
  ["RentCarApps-Java", "Java", "https://github.com/AlfiMaulanaA/RentCarApps-Java"],
  ["ESP32-MicroStation-Box", "C", "https://github.com/AlfiMaulanaA/ESP32-MicroStation-Box"],
  ["E-Attendace", "Vue", "https://github.com/AlfiMaulanaA/E-Attendace"],
  ["motor_payment_app", "PHP", "https://github.com/AlfiMaulanaA/motor_payment_app"],
];

type GitHubRepository = {
  name: string;
  description: string | null;
  language: string;
  stars: number;
  forks: number;
  url: string;
  updatedAt: string;
};

type ContributionDay = {
  date: string;
  count: number;
  level: "NONE" | "FIRST_QUARTILE" | "SECOND_QUARTILE" | "THIRD_QUARTILE" | "FOURTH_QUARTILE";
  color: string;
};

type GitHubData = {
  profile: {
    name: string;
    username: string;
    bio: string;
    avatar: string;
    location: string | null;
    website: string | null;
    url: string;
  };
  repositories: GitHubRepository[];
  contributions: {
    year: number;
    total: number;
    commits: number;
    pullRequests: number;
    issues: number;
    reviews: number;
    calendar: ContributionDay[];
  };
};

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-6 max-w-3xl sm:mb-8 lg:mb-10">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300 sm:mb-3 sm:text-sm">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-3xl md:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-300 sm:mt-4 sm:text-base sm:leading-7">
          {description}
        </p>
      ) : null}
    </div>
  );
}

function LoadingScreen({ lang, onSkip }: { lang: Lang; onSkip: () => void }) {
  return (
    <main className="min-h-[100dvh] bg-zinc-50 text-zinc-950 dark:bg-zinc-950 dark:text-zinc-50">
      <div className="mx-auto grid min-h-[100dvh] max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div className="w-full max-w-xl">
          <div className="mb-8 flex items-center gap-3">
            <span className="flex h-12 w-12 animate-pulse items-center justify-center rounded-md bg-zinc-950 text-sm font-semibold text-white dark:bg-white dark:text-zinc-950">
              AM
            </span>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300">
                Portfolio
              </p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                {lang === "en" ? "Preparing experience" : "Menyiapkan pengalaman"}
              </p>
            </div>
          </div>
          <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">
            Alfi Maulana Al-Farisi
          </h1>
          <div className="mt-8 h-1.5 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
            <div
              className="h-full w-2/3 rounded-full bg-emerald-700 dark:bg-emerald-300"
              style={{ animation: "loading-bar 1s ease-in-out infinite" }}
            />
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onSkip}
            className="mt-6 rounded-md"
          >
            {lang === "en" ? "Enter Portfolio" : "Masuk Portofolio"}
          </Button>
          <style jsx global>{`
            @keyframes loading-bar {
              0% {
                transform: translateX(-110%);
              }
              100% {
                transform: translateX(170%);
              }
            }
          `}</style>
        </div>

        <div>
          <ErgonomicDesk3D lang={lang} />
        </div>
      </div>
    </main>
  );
}

function AnimatedSection({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) {
      return;
    }

    const isMobile = window.innerWidth < 768;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: isMobile ? 0.05 : 0.15,
        rootMargin: isMobile ? "0px 0px -4% 0px" : "-6% 0px -8% 0px",
      }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={id}
      ref={ref}
      className={`${className ?? ""} transform-gpu transition-all duration-500 ease-out motion-reduce:translate-y-0 motion-reduce:scale-100 motion-reduce:opacity-100 motion-reduce:blur-0 ${
        isVisible ? "translate-y-0 scale-100 opacity-100 blur-0" : "translate-y-4 scale-[0.99] opacity-0 blur-[1px] sm:translate-y-8 sm:scale-[0.985] sm:blur-[2px]"
      }`}
    >
      {children}
    </section>
  );
}

function contributionLevelClass(level: ContributionDay["level"]) {
  switch (level) {
    case "FOURTH_QUARTILE":
      return "bg-emerald-700 dark:bg-emerald-300";
    case "THIRD_QUARTILE":
      return "bg-emerald-600 dark:bg-emerald-400";
    case "SECOND_QUARTILE":
      return "bg-emerald-400 dark:bg-emerald-600";
    case "FIRST_QUARTILE":
      return "bg-emerald-200 dark:bg-emerald-800";
    default:
      return "bg-zinc-100 dark:bg-zinc-800";
  }
}

export default function Portfolio() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [introLoading, setIntroLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lang, setLang] = useState<Lang>("en");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [uwbSimOpen, setUwbSimOpen] = useState(false);
  const [containmentSimOpen, setContainmentSimOpen] = useState(false);
  const [bioSimOpen, setBioSimOpen] = useState(false);
  const [githubData, setGithubData] = useState<GitHubData | null>(null);
  const [githubError, setGithubError] = useState<string | null>(null);
  const [githubLoading, setGithubLoading] = useState(true);

  useEffect(() => {
    setMounted(true);
    const introTimer = window.setTimeout(() => {
      setIntroLoading(false);
    }, 4500);

    let ignore = false;
    async function loadGitHub() {
      try {
        const response = await fetch("/api/github", { cache: "no-store" });
        const payload = await response.json();
        if (!response.ok) {
          throw new Error(payload.error || "Failed to load GitHub data");
        }
        if (!ignore) {
          setGithubData(payload);
          setGithubError(null);
        }
      } catch (error) {
        if (!ignore) {
          setGithubError(error instanceof Error ? error.message : "Failed to load GitHub data");
        }
      } finally {
        if (!ignore) {
          setGithubLoading(false);
        }
      }
    }

    loadGitHub();

    return () => {
      window.clearTimeout(introTimer);
      ignore = true;
    };
  }, []);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  if (!mounted || introLoading) {
    return <LoadingScreen lang={lang} onSkip={() => setIntroLoading(false)} />;
  }

  const githubRepositories =
    githubData?.repositories ??
    repositories.map(([name, language, url]) => ({
      name,
      language,
      url,
      description: null,
      stars: 0,
      forks: 0,
      updatedAt: "",
    }));
  const activeContributionDays = githubData?.contributions.calendar.filter((day) => day.count > 0) ?? [];

  return (
    <main className="min-h-[100dvh] bg-zinc-50 text-zinc-950 antialiased dark:bg-zinc-950 dark:text-zinc-50">
      <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-zinc-50/92 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/92">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#" className="group flex items-center gap-3" aria-label="Back to top">
            <span className="flex h-10 w-10 items-center justify-center rounded-md bg-zinc-950 text-sm font-semibold text-white dark:bg-white dark:text-zinc-950">
              AM
            </span>
            <span>
              <span className="block text-sm font-semibold leading-5">Alfi Maulana</span>
              <span className="block text-xs text-zinc-500 dark:text-zinc-400">
                IoT Engineer / Software Developer
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-white"
              >
                {tx(item.label, lang)}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button asChild size="sm" className="hidden rounded-md sm:inline-flex">
              <a href="#contact">{lang === "en" ? "Start a Project" : "Mulai Proyek"}</a>
            </Button>
            <div className="flex items-center rounded-md border border-zinc-200 bg-white p-0.5 dark:border-zinc-800 dark:bg-zinc-900">
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`rounded px-2 py-1 text-xs font-medium transition ${
                  lang === "en"
                    ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950"
                    : "text-zinc-500 dark:text-zinc-400"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("id")}
                className={`rounded px-2 py-1 text-xs font-medium transition ${
                  lang === "id"
                    ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950"
                    : "text-zinc-500 dark:text-zinc-400"
                }`}
              >
                ID
              </button>
            </div>
            <Button
              variant="outline"
              size="icon"
              className="rounded-md"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {mounted && theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="rounded-md lg:hidden"
              onClick={() => setMenuOpen((value) => !value)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        {menuOpen ? (
          <div className="border-t border-zinc-200 bg-zinc-50 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-950 lg:hidden">
            <nav className="mx-auto grid max-w-7xl gap-1" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-md px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-900"
                >
                  {tx(item.label, lang)}
                </a>
              ))}
            </nav>
          </div>
        ) : null}
      </header>

      <AnimatedSection className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:gap-10 sm:px-6 sm:py-16 md:py-20 lg:grid-cols-[1.02fr_0.98fr] lg:px-8 lg:py-24">
          <div className="flex flex-col justify-center">
            <Badge className="mb-4 w-fit rounded-md bg-emerald-50 px-2.5 py-0.5 text-xs text-emerald-800 hover:bg-emerald-50 dark:bg-emerald-950 dark:text-emerald-200 sm:mb-6 sm:px-3 sm:py-1 sm:text-sm">
              {lang === "en"
                ? "Open for Freelance: Software Development & Hardware IoT"
                : "Terbuka untuk Freelance: Software Development & Hardware IoT"}
            </Badge>
            <h1 className="max-w-4xl text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-4xl md:text-6xl">
              Alfi Maulana Al-Farisi
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-700 dark:text-zinc-300 sm:mt-5 sm:text-xl sm:leading-8">
              {lang === "en"
                ? "IoT Engineer, Data Center & Networking Specialist, and Full-Stack Software Developer — available for freelance Software Development and Hardware IoT projects."
                : "IoT Engineer, Spesialis Data Center & Networking, serta Full-Stack Software Developer — melayani proyek freelance Software Development dan Hardware IoT."}
            </p>
            <div className="mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:gap-3">
              <Button asChild size="lg" className="rounded-md">
                <a href="mailto:alfimaulana2003@gmail.com">
                  <Mail className="mr-2 h-4 w-4" />
                  {lang === "en" ? "Contact Me" : "Hubungi Saya"}
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-md">
                <a href="/cv/CV 2024.docx" download>
                  <Download className="mr-2 h-4 w-4" />
                  {lang === "en" ? "Download CV" : "Unduh CV"}
                </a>
              </Button>
              <Button asChild size="lg" variant="ghost" className="rounded-md">
                <a href="https://github.com/AlfiMaulanaA" target="_blank" rel="noreferrer">
                  <Github className="mr-2 h-4 w-4" />
                  GitHub
                </a>
              </Button>
            </div>
          </div>

          <div>
            <div className="overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <button
                type="button"
                className="block w-full"
                onClick={() => setSelectedImage("/hero.jpeg")}
                aria-label="Open containment project preview"
              >
                <img
                  src="/hero.jpeg"
                  alt="Containment monitoring dashboard preview"
                  className="aspect-[4/3] w-full object-cover"
                />
              </button>
              <div className="grid grid-cols-2 gap-3 border-t border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950 sm:grid-cols-3 sm:gap-4 sm:p-5">
                {METRICS_BILINGUAL.map((metric) => (
                  <div key={metric.label.en}>
                    <div className="text-xl font-semibold text-zinc-950 dark:text-white sm:text-2xl">{metric.value}</div>
                    <div className="mt-0.5 text-xs leading-5 text-zinc-500 dark:text-zinc-400 sm:mt-1 sm:text-sm">{tx(metric.label, lang)}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection id="github" className="border-b border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <SectionHeading
            eyebrow={lang === "en" ? "GitHub Live Data" : "Data Live GitHub"}
            title={
              lang === "en"
                ? "Profile, repositories, and contribution activity from GitHub GraphQL."
                : "Profil, repositori, dan aktivitas kontribusi langsung dari GitHub GraphQL."
            }
            description={
              lang === "en"
                ? "Fetched via internal Next.js API route from GitHub GraphQL contributionsCollection so tokens stay server-side."
                : "Data ini diambil melalui internal API route dari GitHub GraphQL contributionsCollection, sehingga token tetap berada di server."
            }
          />

          {githubError ? (
            <Card className="rounded-lg border-red-200 bg-red-50 shadow-none dark:border-red-900 dark:bg-red-950">
              <CardContent className="p-5 text-sm text-red-700 dark:text-red-200">
                GitHub data belum bisa dimuat: {githubError}
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-5 lg:grid-cols-[360px_1fr]">
              <Card className="rounded-lg border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center gap-3 sm:gap-4">
                    {githubData?.profile.avatar ? (
                      <img
                        src={githubData.profile.avatar}
                        alt={`${githubData.profile.username} avatar`}
                        className="h-12 w-12 rounded-full border border-zinc-200 dark:border-zinc-700 sm:h-16 sm:w-16"
                      />
                    ) : (
                      <div className="h-12 w-12 rounded-full bg-zinc-200 dark:bg-zinc-800 sm:h-16 sm:w-16" />
                    )}
                    <div className="min-w-0">
                      <h3 className="text-lg font-semibold text-zinc-950 dark:text-white sm:text-xl">
                        {githubData?.profile.name ?? "Loading GitHub profile"}
                      </h3>
                      <a
                        href={githubData?.profile.url ?? "https://github.com/AlfiMaulanaA"}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 hover:underline dark:text-emerald-300 sm:mt-1 sm:gap-2 sm:text-sm"
                      >
                        <Github className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                        @{githubData?.profile.username ?? "AlfiMaulanaA"}
                      </a>
                    </div>
                  </div>

                  <p className="mt-4 text-xs leading-5 text-zinc-600 dark:text-zinc-300 sm:mt-5 sm:text-sm sm:leading-6">
                    {githubData?.profile.bio ?? "Mengambil bio dari GitHub..."}
                  </p>

                  <div className="mt-4 space-y-2 text-xs text-zinc-600 dark:text-zinc-300 sm:mt-5 sm:space-y-3 sm:text-sm">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-zinc-400 sm:h-4 sm:w-4" />
                      {githubData?.profile.location ?? "Location not set"}
                    </div>
                    <div className="flex items-center gap-2">
                      <ExternalLink className="h-3.5 w-3.5 text-zinc-400 sm:h-4 sm:w-4" />
                      {githubData?.profile.website ? (
                        <a href={githubData.profile.website} target="_blank" rel="noreferrer" className="truncate hover:underline">
                          {githubData.profile.website}
                        </a>
                      ) : (
                        "Website not set"
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="grid gap-4 sm:gap-6">
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 xl:grid-cols-5">
                  {[
                    [
                      "Total",
                      githubData?.contributions.total,
                      lang === "en"
                        ? `${githubData?.contributions.year ?? 2026} contributions`
                        : `kontribusi ${githubData?.contributions.year ?? 2026}`,
                    ],
                    [
                      "Commits",
                      githubData?.contributions.commits,
                      lang === "en" ? "commit contributions" : "kontribusi commit",
                    ],
                    [
                      "Pull Requests",
                      githubData?.contributions.pullRequests,
                      lang === "en" ? "opened PRs" : "PR dibuat",
                    ],
                    [
                      "Issues",
                      githubData?.contributions.issues,
                      lang === "en" ? "opened issues" : "issue dibuat",
                    ],
                    [
                      "Reviews",
                      githubData?.contributions.reviews,
                      lang === "en" ? "PR reviews" : "review PR",
                    ],
                  ].map(([label, value, caption]) => (
                    <Card key={label as string} className="rounded-lg border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                      <CardContent className="p-3 sm:p-4">
                        <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 sm:text-sm">{label}</p>
                        <p className="mt-1.5 text-2xl font-semibold text-zinc-950 dark:text-white sm:mt-2 sm:text-3xl">
                          {githubLoading ? "-" : value ?? 0}
                        </p>
                        <p className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400 sm:mt-1 sm:text-xs">{caption}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <Card className="rounded-lg border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                  <CardContent className="p-3 sm:p-5">
                    <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
                      <div>
                        <h3 className="text-base font-semibold text-zinc-950 dark:text-white sm:text-lg">
                          {lang === "en" ? "Contribution Calendar" : "Kalender Kontribusi"}
                        </h3>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 sm:text-sm">
                          {activeContributionDays.length}{" "}
                          {lang === "en" ? "active days in" : "hari aktif pada"}{" "}
                          {githubData?.contributions.year ?? 2026}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 text-[11px] text-zinc-500 dark:text-zinc-400 sm:gap-2 sm:text-xs">
                        <span>{lang === "en" ? "Less" : "Sedikit"}</span>
                        <span className="h-2.5 w-2.5 rounded-[2px] bg-zinc-100 dark:bg-zinc-800 sm:h-3 sm:w-3 sm:rounded-sm" />
                        <span className="h-2.5 w-2.5 rounded-[2px] bg-emerald-200 dark:bg-emerald-800 sm:h-3 sm:w-3 sm:rounded-sm" />
                        <span className="h-2.5 w-2.5 rounded-[2px] bg-emerald-400 dark:bg-emerald-600 sm:h-3 sm:w-3 sm:rounded-sm" />
                        <span className="h-2.5 w-2.5 rounded-[2px] bg-emerald-600 dark:bg-emerald-400 sm:h-3 sm:w-3 sm:rounded-sm" />
                        <span className="h-2.5 w-2.5 rounded-[2px] bg-emerald-700 dark:bg-emerald-300 sm:h-3 sm:w-3 sm:rounded-sm" />
                        <span>{lang === "en" ? "More" : "Banyak"}</span>
                      </div>
                    </div>

                    <div className="mt-3 overflow-x-auto pb-2 sm:mt-5">
                      <div className="grid min-w-[420px] grid-flow-col grid-rows-7 gap-[2px] sm:min-w-[720px] sm:gap-1">
                        {(githubData?.contributions.calendar ?? Array.from({ length: 365 })).map((day, index) => {
                          const contributionDay = day as ContributionDay | undefined;
                          return (
                            <div
                              key={contributionDay?.date ?? index}
                              title={
                                contributionDay
                                  ? `${contributionDay.date}: ${contributionDay.count} contributions`
                                  : "Loading"
                              }
                              className={`h-2 w-2 rounded-[2px] sm:h-3 sm:w-3 sm:rounded-sm ${contributionLevelClass(contributionDay?.level ?? "NONE")}`}
                            />
                          );
                        })}
                      </div>
                    </div>

                    {activeContributionDays.length > 0 ? (
                      <div className="mt-3 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
                        {activeContributionDays.slice(0, 8).map((day) => (
                          <Badge key={day.date} variant="outline" className="rounded-md border-zinc-300 bg-zinc-50 text-[10px] dark:border-zinc-700 dark:bg-zinc-950 sm:text-xs">
                            {day.date}: {day.count}
                          </Badge>
                        ))}
                      </div>
                    ) : null}
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </div>
      </AnimatedSection>

      <AnimatedSection id="work" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div>
          <SectionHeading
            eyebrow={lang === "en" ? "Selected Work" : "Karya Pilihan"}
            title={
              lang === "en"
                ? "Project interfaces built around real operational needs."
                : "Antarmuka proyek yang dibangun sesuai kebutuhan operasional nyata."
            }
            description={
              lang === "en"
                ? "Includes interactive 3D simulations for UWB Tracking, Containment Digital Twin, and Biometric Access."
                : "Dilengkapi simulasi 3D interaktif untuk UWB Tracking, Digital Twin Containment, dan Akses Biometrik."
            }
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {selectedWorks.map((work) => {
              const localized = SELECTED_WORKS_COPY[work.title];
              return (
              <Card
                key={work.title}
                className="group overflow-hidden rounded-lg border-zinc-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >
                <button
                  type="button"
                  onClick={() => setSelectedImage(work.image)}
                  className="block w-full overflow-hidden border-b border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950"
                >
                  <img
                    src={work.image.replace("/images/", "/images/thumbs/").replace(/\.png$/i, ".webp")}
                    alt={`${work.title} preview`}
                    width={1280}
                    height={800}
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                  />
                </button>
                <CardContent className="p-4 sm:p-5">
                  <div className="mb-2 flex items-start justify-between gap-2 sm:mb-3 sm:gap-3">
                    <div>
                      <p className="text-xs font-medium text-emerald-700 dark:text-emerald-300 sm:text-sm">
                        {localized ? tx(localized.type, lang) : work.type}
                      </p>
                      <h3 className="mt-0.5 text-base font-semibold text-zinc-950 dark:text-white sm:mt-1 sm:text-xl">{work.title}</h3>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      {work.title.includes("Indoor Tracking") ? (
                        <Button
                          type="button"
                          size="sm"
                          onClick={() => setUwbSimOpen(true)}
                          className="h-8 rounded-md bg-emerald-600 px-2.5 text-xs font-medium text-white hover:bg-emerald-500"
                        >
                          {lang === "en" ? "Simulate" : "Simulasi"}
                        </Button>
                      ) : null}
                      {work.title.includes("Containment") ? (
                        <Button
                          type="button"
                          size="sm"
                          onClick={() => setContainmentSimOpen(true)}
                          className="h-8 rounded-md bg-blue-600 px-2.5 text-xs font-medium text-white hover:bg-blue-500"
                        >
                          {lang === "en" ? "Simulate" : "Simulasi"}
                        </Button>
                      ) : null}
                      {work.title.includes("WatchPoint") ? (
                        <Button
                          type="button"
                          size="sm"
                          onClick={() => setBioSimOpen(true)}
                          className="h-8 rounded-md bg-red-600 px-2.5 text-xs font-medium text-white hover:bg-red-500"
                        >
                          {lang === "en" ? "Simulate" : "Simulasi"}
                        </Button>
                      ) : null}
                      <a
                        href={work.href}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-md border border-zinc-200 p-1.5 text-zinc-600 transition hover:border-zinc-950 hover:text-zinc-950 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-white dark:hover:text-white sm:p-2"
                        aria-label={`Open ${work.title}`}
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                  <p className="text-xs leading-5 text-zinc-600 dark:text-zinc-300 sm:text-sm sm:leading-6">
                    {localized ? tx(localized.description, lang) : work.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5 sm:mt-4 sm:gap-2">
                    {work.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="rounded-md">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
              );
            })}
          </div>

          <div className="mt-12">
            <SectionHeading
              eyebrow={lang === "en" ? "Latest Engineering & R&D" : "Proyek Terbaru & R&D"}
              title={
                lang === "en"
                  ? "Recent AI Vision, Hardware IoT, DCIM, and Enterprise builds."
                  : "Proyek terbaru di bidang AI Vision, Hardware IoT, DCIM, dan Enterprise."
              }
            />
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {LATEST_PROJECTS.map((proj) => (
                <Card
                  key={proj.slug}
                  className="rounded-lg border-zinc-200 bg-white shadow-sm transition hover:border-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-white"
                >
                  <CardContent className="flex h-full flex-col justify-between p-5">
                    <div>
                      <p className="text-xs font-medium text-emerald-700 dark:text-emerald-300">
                        {proj.category}
                      </p>
                      <h3 className="mt-1 text-base font-semibold text-zinc-950 dark:text-white sm:text-lg">
                        {tx(proj.title, lang)}
                      </h3>
                      <p className="mt-2 text-xs leading-5 text-zinc-600 dark:text-zinc-300 sm:text-sm">
                        {tx(proj.description, lang)}
                      </p>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {proj.stack.map((tech) => (
                        <Badge key={tech} variant="secondary" className="rounded-md">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection id="freelance" className="border-t border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <SectionHeading
            eyebrow={lang === "en" ? "Freelance Services & Engagement" : "Layanan Freelance & Kolaborasi"}
            title={
              lang === "en"
                ? "Clear freelance scope for Hardware IoT, Data Center & Networking, and Software."
                : "Cakupan layanan freelance untuk Hardware IoT, Data Center & Jaringan, serta Software."
            }
            description={
              lang === "en"
                ? "Available for project-based builds, prototyping, system integration, or technical consulting."
                : "Tersedia untuk pengerjaan berbasis proyek, prototyping, integrasi sistem, maupun konsultasi teknis."
            }
          />
          <div className="grid gap-5 lg:grid-cols-3">
            {FREELANCE_PACKAGES.map((pkg) => (
              <Card
                key={pkg.id}
                className="flex flex-col justify-between rounded-lg border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
              >
                <CardContent className="flex h-full flex-col justify-between p-5 sm:p-6">
                  <div>
                    <Badge variant="outline" className="rounded-md text-xs">
                      {tx(pkg.badge, lang)}
                    </Badge>
                    <h3 className="mt-3 text-lg font-semibold text-zinc-950 dark:text-white">
                      {tx(pkg.title, lang)}
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-zinc-600 dark:text-zinc-300 sm:text-sm sm:leading-6">
                      {tx(pkg.description, lang)}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {pkg.deliverables.map((item) => (
                        <li
                          key={item.en}
                          className="flex gap-2 text-xs text-zinc-700 dark:text-zinc-200 sm:text-sm"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-300" />
                          <span>{tx(item, lang)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    <Button asChild size="sm" className="flex-1 rounded-md">
                      <a
                        href={`https://wa.me/6283116297507?text=${encodeURIComponent(pkg.whatsappPrefill)}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Phone className="mr-1.5 h-3.5 w-3.5" />
                        WhatsApp
                      </a>
                    </Button>
                    <Button asChild size="sm" variant="outline" className="flex-1 rounded-md">
                      <a
                        href={`mailto:alfimaulana2003@gmail.com?subject=${encodeURIComponent(tx(pkg.title, lang))}`}
                      >
                        <Mail className="mr-1.5 h-3.5 w-3.5" />
                        Email
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
            <div className="mt-8 flex flex-col items-start justify-between gap-3 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900 sm:flex-row sm:items-center">
              <p className="text-xs text-zinc-600 dark:text-zinc-300 sm:text-sm">
                {lang === "en"
                  ? "Ready-to-use NDA, Statement of Work (SOW), Service Contract (SPK), and Handover (BAST) templates for client onboarding."
                  : "Tersedia template NDA, Statement of Work (SOW), Kontrak SPK, dan BAST siap pakai untuk onboarding klien."}
              </p>
              <Button asChild size="sm" variant="outline" className="shrink-0 rounded-md">
                <Link href="/business">
                  {lang === "en" ? "Open Contract & SOW Templates" : "Buka Template Kontrak & SOW"}
                </Link>
              </Button>
            </div>
        </div>
      </AnimatedSection>

      <AnimatedSection id="capabilities" className="border-y border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div>
            <SectionHeading
              eyebrow={lang === "en" ? "Capabilities" : "Kapabilitas"}
              title={
                lang === "en"
                  ? "A practical mix of hardware, software, and field delivery."
                  : "Perpaduan praktis antara hardware, software, dan implementasi lapangan."
              }
              description={
                lang === "en"
                  ? "What Alfi delivers in business terms, supported by concrete technical scope."
                  : "Solusi yang Alfi kerjakan dari sisi bisnis maupun cakupan teknis di lapangan."
              }
            />
            <div className="grid gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-4">
              {capabilities.map((capability, idx) => {
                const loc = CAPABILITIES_BILINGUAL[idx];
                return (
                <Card key={capability.title} className="rounded-lg border-zinc-200 bg-zinc-50 shadow-none dark:border-zinc-800 dark:bg-zinc-900">
                  <CardContent className="p-4 sm:p-6">
                    <capability.icon className="h-7 w-7 text-emerald-700 dark:text-emerald-300 sm:h-8 sm:w-8" />
                    <h3 className="mt-4 text-base font-semibold text-zinc-950 dark:text-white sm:mt-5 sm:text-lg">
                      {loc ? tx(loc.title, lang) : capability.title}
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-zinc-600 dark:text-zinc-300 sm:mt-3 sm:text-sm sm:leading-6">
                      {loc ? tx(loc.description, lang) : capability.description}
                    </p>
                    <ul className="mt-3 space-y-2 sm:mt-5 sm:space-y-3">
                      {(loc ? loc.points.map((pt) => tx(pt, lang)) : capability.points).map((point) => (
                        <li key={point} className="flex gap-1.5 text-xs text-zinc-700 dark:text-zinc-200 sm:gap-2 sm:text-sm">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700 dark:text-emerald-300 sm:h-4 sm:w-4" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
                );
              })}
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection id="experience" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div>
          <SectionHeading
            eyebrow={lang === "en" ? "Experience" : "Pengalaman"}
            title={
              lang === "en"
                ? "Engineering profile grounded in automation and product delivery."
                : "Profil engineering yang berakar pada otomasi industri dan pengiriman produk."
            }
          />
          <div className="grid gap-6 sm:gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-4">
              {EXPERIENCES_BILINGUAL.map((item) => (
                <Card key={item.company} className="rounded-lg border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
                      <div>
                        <h3 className="text-base font-semibold text-zinc-950 dark:text-white sm:text-lg">{tx(item.role, lang)}</h3>
                        <p className="mt-1 flex items-center gap-2 text-xs font-medium text-zinc-600 dark:text-zinc-300 sm:text-sm">
                          <Building2 className="h-4 w-4" />
                          {item.company}
                        </p>
                      </div>
                      <Badge variant="outline" className="w-fit rounded-md">
                        <Calendar className="mr-1.5 h-3.5 w-3.5" />
                        {tx(item.period, lang)}
                      </Badge>
                    </div>
                    <p className="mt-3 text-xs leading-5 text-zinc-600 dark:text-zinc-300 sm:mt-4 sm:text-sm sm:leading-6">{tx(item.description, lang)}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="rounded-lg border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <GraduationCap className="h-6 w-6 text-emerald-700 dark:text-emerald-300 sm:h-7 sm:w-7" />
                  <h3 className="text-base font-semibold text-zinc-950 dark:text-white sm:text-lg">
                    {lang === "en" ? "Education" : "Pendidikan"}
                  </h3>
                </div>
                <div className="mt-4 space-y-4 sm:mt-6 sm:space-y-6">
                  {EDUCATION_BILINGUAL.map((item) => (
                    <div key={item.school} className="border-l border-zinc-200 pl-4 dark:border-zinc-700 sm:pl-5">
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 sm:text-sm">{tx(item.period, lang)}</p>
                      <h4 className="mt-0.5 text-sm font-semibold text-zinc-950 dark:text-white sm:mt-1 sm:text-base">{item.school}</h4>
                      <p className="mt-1.5 text-xs leading-5 text-zinc-600 dark:text-zinc-300 sm:mt-2 sm:text-sm sm:leading-6">{tx(item.focus, lang)}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950 sm:mt-8 sm:p-5">
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <Award className="h-5 w-5 text-emerald-700 dark:text-emerald-300 sm:h-6 sm:w-6" />
                    <h3 className="text-sm font-semibold text-zinc-950 dark:text-white sm:text-base">
                      {lang === "en" ? "Leadership" : "Kepemimpinan"}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-5 text-zinc-600 dark:text-zinc-300 sm:mt-3 sm:text-sm sm:leading-6">
                    {lang === "en"
                      ? "Karate-DO Head Coach, Karang Taruna public relations, class representative council creative team, and student council experience."
                      : "Pelatih Kepala Karate-DO, Humas Karang Taruna, tim kreatif MPK, dan pengalaman OSIS."}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection id="skills" className="border-y border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div>
            <SectionHeading
              eyebrow={lang === "en" ? "Skills" : "Keahlian"}
              title={
                lang === "en"
                  ? "Technical depth with a clear engineering support layer."
                  : "Kedalaman teknis didukung fondasi engineering yang kuat."
              }
            />
            <div className="grid gap-6 sm:gap-8 lg:grid-cols-[1fr_340px]">
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 sm:gap-4">
                {technicalSkills.map((skill) => (
                  <div key={skill.name} className="rounded-lg border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-900 sm:p-4">
                    <div className="flex items-center justify-between gap-2 sm:gap-3">
                      <div className="flex items-center gap-2 sm:gap-3">
                        <skill.icon className="h-5 w-5 text-zinc-800 dark:text-zinc-100 sm:h-6 sm:w-6" />
                        <span className="text-sm font-medium text-zinc-950 dark:text-white sm:text-base">{skill.name}</span>
                      </div>
                      <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 sm:text-sm">{skill.value}%</span>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800 sm:mt-3 sm:h-2">
                      <div className="h-full rounded-full bg-emerald-700 dark:bg-emerald-400" style={{ width: `${skill.value}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              <Card className="rounded-lg border-zinc-200 bg-zinc-50 shadow-none dark:border-zinc-800 dark:bg-zinc-900">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <Network className="h-6 w-6 text-emerald-700 dark:text-emerald-300 sm:h-7 sm:w-7" />
                    <h3 className="text-base font-semibold text-zinc-950 dark:text-white sm:text-lg">
                      {lang === "en" ? "Engineering & Tools" : "Engineering & Perangkat"}
                    </h3>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
                    {engineeringSkills.map((skill) => (
                      <Badge key={skill} variant="outline" className="rounded-md border-zinc-300 bg-white text-[11px] dark:border-zinc-700 dark:bg-zinc-950 sm:text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection id="certificates" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div>
          <SectionHeading
            eyebrow={lang === "en" ? "Certificates" : "Sertifikasi"}
            title={
              lang === "en"
                ? "Credentials that support IoT, security, UX, and cloud work."
                : "Sertifikasi yang mendukung keahlian IoT, keamanan siber, UX, dan cloud."
            }
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {certificates.map((certificate) => (
              <Card key={certificate.title} className="group overflow-hidden rounded-lg border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                <button
                  type="button"
                  onClick={() => setSelectedImage(certificate.image)}
                  className="block w-full overflow-hidden border-b border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950"
                >
                  <img
                    src={certificate.image}
                    alt={`${certificate.title} certificate`}
                    className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </button>
                <CardContent className="p-4 sm:p-5">
                  <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 sm:text-sm">{certificate.issuer}</p>
                  <h3 className="mt-1 text-base font-semibold text-zinc-950 dark:text-white sm:text-lg">{certificate.title}</h3>
                  <Button asChild variant="outline" size="sm" className="mt-4 rounded-md sm:mt-5">
                    <a href={certificate.href} target="_blank" rel="noreferrer">
                      {lang === "en" ? "View Credential" : "Lihat Sertifikat"}
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection id="contact" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid gap-6 rounded-xl border border-zinc-200 bg-zinc-950 p-4 text-white shadow-sm dark:border-zinc-800 sm:gap-8 sm:p-6 md:grid-cols-[1fr_auto] md:p-8 lg:p-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300 sm:text-sm">
              {lang === "en" ? "Contact" : "Kontak"}
            </p>
            <h2 className="mt-2 max-w-2xl text-2xl font-semibold tracking-tight sm:mt-3 sm:text-3xl md:text-4xl">
              {lang === "en"
                ? "Need an engineer who can connect software with real equipment?"
                : "Butuh engineer yang bisa menghubungkan software dengan perangkat keras nyata?"}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-300 sm:mt-4 sm:text-base sm:leading-7">
              {lang === "en"
                ? "Discuss IoT systems, automation projects, dashboards, full-stack applications, or freelance technical implementation."
                : "Diskusikan proyek IoT, otomasi industri, dashboard DCIM, aplikasi web/mobile, atau kolaborasi freelance teknis."}
            </p>
          </div>
          <div className="flex flex-col justify-center gap-2.5 sm:gap-3 md:min-w-64">
            <Button asChild size="lg" className="rounded-md bg-white text-zinc-950 hover:bg-zinc-100">
              <a href="mailto:alfimaulana2003@gmail.com">
                <Mail className="mr-2 h-4 w-4" />
                <span className="truncate">alfimaulana2003@gmail.com</span>
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-md border-zinc-600 bg-transparent text-white hover:bg-white hover:text-zinc-950">
              <a href="https://wa.me/6283116297507" target="_blank" rel="noreferrer">
                <Phone className="mr-2 h-4 w-4" />
                +62 831-1629-7507
              </a>
            </Button>
          </div>
        </div>
      </AnimatedSection>

      <footer className="border-t border-zinc-200 px-4 py-6 dark:border-zinc-800 sm:py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 text-xs text-zinc-500 dark:text-zinc-400 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:text-sm">
          <p>© 2026 Alfi Maulana Al-Farisi. Built with Next.js and Tailwind CSS.</p>
          <div className="flex gap-3 sm:gap-4">
            <a className="hover:text-zinc-950 dark:hover:text-white" href="https://github.com/AlfiMaulanaA" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a className="hover:text-zinc-950 dark:hover:text-white" href="mailto:alfimaulana2003@gmail.com">
              Email
            </a>
            <a className="hover:text-zinc-950 dark:hover:text-white" href="https://wa.me/6283116297507" target="_blank" rel="noreferrer">
              WhatsApp
            </a>
          </div>
        </div>
      </footer>

      <Dialog open={Boolean(selectedImage)} onOpenChange={(open) => !open && setSelectedImage(null)}>
        <DialogContent className="max-w-6xl border-zinc-800 bg-black p-0">
          {selectedImage ? (
            <img src={selectedImage} alt="Fullscreen preview" className="max-h-[86vh] w-full rounded-md object-contain" />
          ) : null}
        </DialogContent>
      </Dialog>

      <Dialog open={uwbSimOpen} onOpenChange={setUwbSimOpen}>
        <DialogContent className="max-h-[92dvh] w-[95vw] max-w-6xl overflow-y-auto border-zinc-200 p-0 dark:border-zinc-800">
          {uwbSimOpen ? <UwbIsometricSim lang={lang} /> : null}
        </DialogContent>
      </Dialog>

      <Dialog open={containmentSimOpen} onOpenChange={setContainmentSimOpen}>
        <DialogContent className="max-h-[92dvh] w-[95vw] max-w-6xl overflow-y-auto border-zinc-200 p-0 dark:border-zinc-800">
          {containmentSimOpen ? <ContainmentDigitalTwinSim lang={lang} /> : null}
        </DialogContent>
      </Dialog>

      <Dialog open={bioSimOpen} onOpenChange={setBioSimOpen}>
        <DialogContent className="max-h-[92dvh] w-[95vw] max-w-6xl overflow-y-auto border-zinc-200 p-0 dark:border-zinc-800">
          {bioSimOpen ? <BiometricDoorSim lang={lang} /> : null}
        </DialogContent>
      </Dialog>

      <SmartQaWidget lang={lang} />
    </main>
  );
}
