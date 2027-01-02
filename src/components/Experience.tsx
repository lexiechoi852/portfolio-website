import Navigation from "./Navigation";
import SectionHeading from "./SectionHeading";
import TagList from "./TagList";

import type { JSX } from "react";

const experiences = [
  {
    title: "Junior Web Developer",
    companyName: "Kenilworth Media Inc.",
    duration: "Apr 2026 to present",
    topResult:
      "Build responsive HTML email newsletters that work across email clients, including Outlook, and run the campaigns in Omeda.",
    highlights: [
      "Handle audience segments, automated workflows, testing and scheduling in Omeda.",
      "Build desktop apps with Tauri, Rust and Svelte to automate repetitive work, including an image resizer and a QR code scanner.",
      "Maintain and improve WordPress websites with PHP, JavaScript, HTML and CSS.",
      "Use ChatGPT and Claude to support debugging, code review, testing and documentation.",
    ],
    stacks: [
      "HTML email",
      "Omeda",
      "WordPress",
      "PHP",
      "Tauri",
      "Rust",
      "Svelte",
      "TypeScript",
    ],
  },
  {
    title: "Senior Programmer",
    companyName: "Ricacorp Properties Limited",
    duration: "Jan 2022 to Feb 2023",
    topResult:
      "Raised the desktop PageSpeed score by 50% and cut Google Maps costs by US$5,000 a month.",
    highlights: [
      "Doubled the mobile PageSpeed score.",
      "Launched a website and service on Azure Functions, App Service and Azure DevOps.",
      "Worked with business analysts to deliver on tight timelines.",
    ],
    stacks: ["Azure", "TypeScript", "SEO", "Performance"],
  },
  {
    title: "Web Developer",
    companyName: "Ricacorp Properties Limited",
    duration: "Oct 2020 to Dec 2021",
    topResult:
      "Built and launched more than 10 websites with Angular and TypeScript.",
    highlights: [
      "Used server-side rendering to improve performance.",
      "Designed REST APIs with Node.js, Express.js and Nest.js.",
      "Automated sitemap generation to improve search rankings.",
      "Maintained custom WordPress plugins.",
    ],
    stacks: ["Angular", "WordPress", "SCSS", "Nest.js"],
  },
];

const Experience = (): JSX.Element => (
  <section className="relative py-18 lg:px-8 lg:pb-24" id="experience">
    <SectionHeading>Experience</SectionHeading>
    <div className="flex flex-col gap-16">
      {experiences.map((experience) => (
        <article
          key={experience.title}
          className="flex flex-col gap-x-10 gap-y-1.5 lg:flex-row"
        >
          <div className="shrink-0 pt-1 font-semibold text-muted lg:w-48">
            {experience.duration}
          </div>
          <div>
            <h3 className="text-2xl font-bold">{experience.title}</h3>
            <div className="font-semibold text-muted">
              {experience.companyName}
            </div>
            <p className="mt-3 max-w-2xl text-xl leading-snug font-bold text-accent">
              {experience.topResult}
            </p>
            <ul className="mt-2.5 mb-4 max-w-3xl list-disc pl-5">
              {experience.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
            <TagList tags={experience.stacks} />
          </div>
        </article>
      ))}
    </div>
    <Navigation showTop next="#projects" />
  </section>
);

export default Experience;
