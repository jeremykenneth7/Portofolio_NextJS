import type { StaticImageData } from "next/image";
import bangkit from "@/images/certificates/bangkit.webp";
import english from "@/images/certificates/english.webp";
import preparing from "@/images/certificates/preparing.webp";
import bits from "@/images/certificates/bits.webp";
import sysmin from "@/images/certificates/sysmin.webp";
import react from "@/images/certificates/react.webp";
import frontend from "@/images/certificates/frontend.webp";
import js from "@/images/certificates/js.webp";
import web from "@/images/certificates/web.webp";
import cloud from "@/images/certificates/cloud.webp";
import backend from "@/images/certificates/backend.webp";
import software from "@/images/certificates/software.webp";
import logic from "@/images/certificates/logic.webp";
import github from "@/images/certificates/github.webp";
import dart from "@/images/certificates/dart.webp";
import proyek from "@/images/certificates/proyek.webp";
import data from "@/images/certificates/data.webp";

export type Certificate = {
  title: string;
  issuer: string;
  image: StaticImageData;
  href: string;
};

export const certificates: Certificate[] = [
  {
    title: "Cloud Computing",
    issuer: "Bangkit Academy 2023",
    image: bangkit,
    href: "https://drive.google.com/file/d/1IB82OLatobr1c88ynCQh3_phdvItTRxU/view",
  },
  {
    title: "English for Business Communication",
    issuer: "The British Institute",
    image: english,
    href: "https://drive.google.com/file/d/13YCRt9qLIrEZ2a90AnIpBoJeS7o7pKrr/view",
  },
  {
    title: "Cloud Security Engineer",
    issuer: "Coursera",
    image: preparing,
    href: "https://coursera.org/share/9e4673e59337bc071397c37e0a3a2671",
  },
  {
    title: "The Bits and Bytes of Computer Networking",
    issuer: "Coursera",
    image: bits,
    href: "https://coursera.org/share/122c87baf0ad5961654cf058510f82ae",
  },
  {
    title: "System Administration and IT Infrastructure",
    issuer: "Coursera",
    image: sysmin,
    href: "https://coursera.org/share/63e902db5f6180058c884b70ff020496",
  },
  {
    title: "Membuat Aplikasi Web dengan React",
    issuer: "Dicoding",
    image: react,
    href: "https://www.dicoding.com/certificates/0LZ0Q7O1NZ65",
  },
  {
    title: "Belajar Membuat Front-End Web",
    issuer: "Dicoding",
    image: frontend,
    href: "https://www.dicoding.com/certificates/4EXG44N5GPRL",
  },
  {
    title: "Belajar Dasar Pemrograman JavaScript",
    issuer: "Dicoding",
    image: js,
    href: "https://www.dicoding.com/certificates/53XE4N95RZRN",
  },
  {
    title: "Belajar Dasar Pemrograman Web",
    issuer: "Dicoding",
    image: web,
    href: "https://www.dicoding.com/certificates/0LZ0QD0NNZ65",
  },
  {
    title: "Menjadi Google Cloud Engineer",
    issuer: "Dicoding",
    image: cloud,
    href: "https://www.dicoding.com/certificates/98XWV1NMJPM3",
  },
  {
    title: "Back-End dengan Google Cloud",
    issuer: "Dicoding",
    image: backend,
    href: "https://www.dicoding.com/certificates/GRX52O6J2X0M",
  },
  {
    title: "Memulai Menjadi Pengembang Software",
    issuer: "Dicoding",
    image: software,
    href: "https://www.dicoding.com/certificates/L4PQGVWVOZO1",
  },
  {
    title: "Programming Logic",
    issuer: "Dicoding",
    image: logic,
    href: "https://www.dicoding.com/certificates/0LZ097MOKZ65",
  },
  {
    title: "Belajar GitHub",
    issuer: "Dicoding",
    image: github,
    href: "https://www.dicoding.com/certificates/N9ZO6VG2DXG5",
  },
  {
    title: "Memulai Pemrograman dengan Dart",
    issuer: "Dicoding",
    image: dart,
    href: "https://www.dicoding.com/certificates/81P2VVWQYPOY",
  },
  {
    title: "Manajemen Proyek",
    issuer: "Dicoding",
    image: proyek,
    href: "https://www.dicoding.com/certificates/NVP77Q3MWPR0",
  },
  {
    title: "Data Science",
    issuer: "Dicoding",
    image: data,
    href: "https://www.dicoding.com/certificates/53XEYQ04VPRN",
  },
];
