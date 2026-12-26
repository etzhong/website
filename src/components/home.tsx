"use client";

import Image from "next/image";
import headshot from "../../public/_static/headshot.jpg";
import { SOCIALS } from "../data/socials";
import { SocialLink } from "@/components/social-link";
import type { ReactNode } from "react";
import { observeFades } from "@/lib/fade";

export function Home({
  title,
  paragraphs,
}: {
  title: string;
  paragraphs: ReactNode[];
}) {
  return (
    <section ref={observeFades} className="flex grow flex-col justify-center">
      {/* Avatar */}
      <div data-fade>
        <button
          type="button"
          className="portrait block h-32 w-32 rounded-full mb-5"
          disabled
        >
          <span className="block h-full overflow-hidden rounded-full">
            <Image
              src={headshot}
              width={256}
              height={256}
              alt="Eric Zhong"
              unoptimized
              priority
              className="h-full w-full object-cover"
            />
          </span>
        </button>
      </div>

      {/* Headline */}
      <h1 data-fade className="text-5xl font-bold">
        {title.split(/(\bEric\b!?)/).map((part, i) =>
          i === 1 ? (
            <span key={i} className="intro-name">
              {part}
            </span>
          ) : (
            part
          ),
        )}
      </h1>
      <div className="h-2"></div>

      {/* Body */}
      <div className="bio text-gray-700 dark:text-gray-300">
        {paragraphs.map((paragraph, index) => (
          <p data-fade key={index} className="mt-4 mb-4">
            {paragraph}
          </p>
        ))}
      </div>

      <div className="socials mt-2">
        {SOCIALS.map((social) => (
          <div data-fade key={social.label}>
            <SocialLink {...social} />
          </div>
        ))}
      </div>
    </section>
  );
}
