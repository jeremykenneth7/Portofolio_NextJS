import type { StaticImageData } from "next/image";
import photocore from "@/images/work/photocore.webp";
import imigrasi from "@/images/work/imigrasi.webp";
import roommate from "@/images/work/roommate.webp";
import tokoEmas from "@/images/work/toko-emas.webp";
import kasil from "@/images/work/kasil.webp";
import ksp from "@/images/work/ksp.webp";
import jogjaDataku from "@/images/work/jogja-dataku.webp";
import lexon from "@/images/work/lexon.webp";
import letra from "@/images/work/letra.webp";
import discoverBantul from "@/images/work/discover-bantul.webp";
import kediri from "@/images/work/kediri.webp";
import groundTruthed from "@/images/work/ground-truthed.webp";
import aduanIntanBanjar from "@/images/work/aduan-intan-banjar.webp";
import pasangBaruIntanBanjar from "@/images/work/pasang-baru-intan-banjar.webp";
import sigap from "@/images/work/sigap.webp";
import photocoreDashboard from "@/images/work/photocore-dashboard.webp";
import lexonResearch from "@/images/work/lexon-research.webp";
import ozLoyalty from "@/images/work/oz-loyalty.webp";
import nailsByGinger from "@/images/work/nails-by-ginger.webp";
import dynamics from "@/images/work/dynamics.webp";
import coreworksStudio from "@/images/work/coreworks-studio.webp";
import coreworksPos from "@/images/work/coreworks-pos.webp";
import coreworksErp from "@/images/work/coreworks-erp.webp";
import mahjongcore from "@/images/work/mahjongcore.webp";
import bintangNusantara from "@/images/work/bintang-nusantara.webp";
import bintangOli from "@/images/work/bintang-oli.webp";
import angkasa from "@/images/work/angkasa.webp";

export type Project = {
  title: string;
  image: StaticImageData;
  tags: string;
  href?: string;
  position?: string;
};

export const projects: Project[] = [
  {
    title: "PhotoCore",
    image: photocore,
    tags: "PC app, Website",
    href: "https://photocore.id/",
  },
  {
    title: "Direktorat Jenderal Imigrasi Republik Indonesia",
    image: imigrasi,
    tags: "Government website",
    href: "https://www.imigrasi.go.id/",
  },
  {
    title: "Roommate Interior",
    image: roommate,
    tags: "Website, Admin system",
    href: "https://roommateinterior.com/",
  },
  {
    title: "Toko Emas Kembang",
    image: tokoEmas,
    tags: "Gold sales, Stock, Payroll",
  },
  {
    title: "Kasil, Paniradya Kaistimewaan",
    image: kasil,
    tags: "Special fund map",
    position: "top",
  },
  { title: "KSP Artha Parama", image: ksp, tags: "Savings and loan system" },
  { title: "Jogja Dataku", image: jogjaDataku, tags: "Regional data portal" },
  { title: "Lexon", image: lexon, tags: "Legal AI workspace" },
  {
    title: "Letra Mahjong Club",
    image: letra,
    tags: "Website, Table booking",
    href: "https://letramahjong.com/",
  },
  {
    title: "Discover Bantul",
    image: discoverBantul,
    tags: "Android and iOS app",
  },
  {
    title: "Satu Data Kota Kediri",
    image: kediri,
    tags: "Open data portal",
    href: "https://satudata.kedirikota.go.id/",
  },
  {
    title: "Ground Truthed",
    image: groundTruthed,
    tags: "Forest monitoring map",
    href: "https://ground-truthed.id",
  },
  {
    title: "Aduan Intan Banjar",
    image: aduanIntanBanjar,
    tags: "Customer complaints",
    href: "https://aduan.intanbanjar.id/",
  },
  {
    title: "Pasang Baru Intan Banjar",
    image: pasangBaruIntanBanjar,
    tags: "Water meter sign-up",
    href: "https://samba.intanbanjar.id/",
  },
  {
    title: "SIGAP, Ministry of Forestry",
    image: sigap,
    tags: "Geospatial portal",
    href: "https://sigap.kehutanan.go.id/",
  },
  {
    title: "PhotoCore Dashboard",
    image: photocoreDashboard,
    tags: "Booths, Payments, Reports",
  },
  {
    title: "Lexon Research",
    image: lexonResearch,
    tags: "Regulation search, Data",
  },
  { title: "OZ Loyalty", image: ozLoyalty, tags: "Mobile app" },
  {
    title: "Nails by Ginger",
    image: nailsByGinger,
    tags: "Appointment booking",
    href: "https://nailsbyginger.com/",
  },
  {
    title: "Dynamics Home Decor",
    image: dynamics,
    tags: "Website, Project system",
    href: "https://dynamicshomedecor.site/",
  },
  {
    title: "CoreWorks Studio",
    image: coreworksStudio,
    tags: "Company website",
  },
  {
    title: "CoreWorks POS",
    image: coreworksPos,
    tags: "Cashier, Kitchen, Reports",
  },
  {
    title: "CoreWorks ERP",
    image: coreworksErp,
    tags: "Projects, Finance, Payroll",
  },
  { title: "MahjongCore", image: mahjongcore, tags: "Club management system" },
  {
    title: "Bintang Nusantara",
    image: bintangNusantara,
    tags: "Multi-branch POS",
  },
  { title: "Bintang Oli", image: bintangOli, tags: "POS, Inventory" },
  {
    title: "Angkasa Tour and Travel",
    image: angkasa,
    tags: "Travel booking",
    href: "https://angkasatour.co.id/",
  },
];

// PhotoCore opens in the middle; the second slide sits to its right, the last to its left.
export const heroProjects = [
  "PhotoCore",
  "Direktorat Jenderal Imigrasi Republik Indonesia",
  "Roommate Interior",
  "Letra Mahjong Club",
  "Aduan Intan Banjar",
  "Pasang Baru Intan Banjar",
].map((title) => {
  const project = projects.find((p) => p.title === title);
  if (!project) throw new Error(`Hero project "${title}" is missing from projects`);
  return project;
});
