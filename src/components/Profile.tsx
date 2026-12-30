import Image from "next/image";

import ButtonLink from "./ButtonLink";
import GithubIcon from "./icons/GithubIcon";
import LinkedInIcon from "./icons/LinkedInIcon";
import Navigation from "./Navigation";
import Results from "./Results";

import type { JSX } from "react";

const Profile = (): JSX.Element => (
  <section
    className="relative flex min-h-[90dvh] flex-col justify-center gap-12 py-6"
    id="profile"
  >
    <div className="flex flex-col items-center justify-center gap-8 md:flex-row md:gap-20">
      <Image
        priority
        alt="Portrait of Lexie Choi"
        className="size-64 rounded-full lg:size-95"
        height={400}
        src="/lexie-choi.png"
        width={400}
      />
      <div className="flex flex-col items-center gap-3 text-center">
        <p className="text-lg font-semibold text-muted">Hello, I&apos;m</p>
        <h1 className="font-display text-[min(3rem,13vw)] lg:text-6xl">
          Lexie Choi
        </h1>
        <p className="mb-2 text-2xl font-semibold text-muted">
          Full Stack Developer
        </p>
        <div className="flex flex-wrap justify-center gap-2.5">
          <ButtonLink
            href="https://github.com/lexiechoi852"
            icon={<GithubIcon />}
          >
            GitHub
          </ButtonLink>
          <ButtonLink
            href="https://www.linkedin.com/in/lexie-choi"
            icon={<LinkedInIcon />}
          >
            LinkedIn
          </ButtonLink>
        </div>
      </div>
    </div>
    <Results />
    <Navigation next="#experience" />
  </section>
);

export default Profile;
