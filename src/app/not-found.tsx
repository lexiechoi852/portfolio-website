import ButtonLink from "@/components/ButtonLink";
import Navbar from "@/components/Navbar";

import type { Metadata } from "next";
import type { JSX } from "react";

export const metadata: Metadata = { title: "Page not found | Lexie Choi" };

const NotFound = (): JSX.Element => (
  <div className="container mx-auto flex flex-col p-6">
    <Navbar />
    <main className="flex min-h-[75dvh] flex-col items-center justify-center gap-4 text-center">
      <p className="font-display text-7xl text-accent sm:text-8xl">404</p>
      <h1 className="font-display text-4xl sm:text-5xl">Page not found</h1>
      <p className="text-lg text-balance text-muted">
        This page may have moved, or the address may have a typo.
      </p>
      <div className="mt-3 flex flex-wrap justify-center gap-2.5">
        <ButtonLink primary href="/">
          Go to the home page
        </ButtonLink>
        <ButtonLink href="/#projects">See my projects</ButtonLink>
      </div>
    </main>
  </div>
);

export default NotFound;
