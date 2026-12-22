import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import terminal from "@/images/art/terminal.webp";
import { ArrowRight } from "@/components/icons";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="jk lost">
      <Image className="clay-mask" src={terminal} alt="" sizes="280px" preload />
      <h1>
        Nothing lives here. <span className="g">The page may have moved.</span>
      </h1>
      <Link className="btn dark" href="/">
        Go to the homepage
        <span className="arr">
          <ArrowRight />
        </span>
      </Link>
    </main>
  );
}
