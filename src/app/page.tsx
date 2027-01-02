import Experience from "@/components/Experience";
import Navbar from "@/components/Navbar";
import Profile from "@/components/Profile";
import Projects from "@/components/Projects";

import type { Metadata } from "next";
import type { JSX } from "react";

// Set here, not in the layout, so other pages don't claim to be the home page.
export const metadata: Metadata = { alternates: { canonical: "/" } };

const Home = (): JSX.Element => (
  <div className="container mx-auto flex flex-col p-6">
    <Navbar />
    <main className="flex flex-col">
      <Profile />
      <Experience />
      <Projects />
    </main>
  </div>
);

export default Home;
