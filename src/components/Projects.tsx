import Image from "next/image";

import ButtonLink from "./ButtonLink";
import ExternalLinkIcon from "./icons/ExternalLinkIcon";
import GithubIcon from "./icons/GithubIcon";
import Navigation from "./Navigation";
import SectionHeading from "./SectionHeading";
import TagList from "./TagList";

import type { JSX } from "react";

import type { Project } from "@/types/project";

const projects: Project[] = [
  {
    name: "Easy Trip",
    image: "/easy-trip-screenshot.png",
    imageAlt: "Easy Trip: a map of Toronto above a list of attractions",
    description:
      "Plan a trip in Toronto. Pick attractions, arrange them on a calendar, and get an itinerary with travel times and routes.",
    liveSite: "https://easy-trip.lexiechoi.com",
    backendGithubUrl: "https://github.com/lexiechoi852/easy-trip-laravel",
    frontendGithubUrl: "https://github.com/lexiechoi852/easy-trip-next",
    workInProgress: false,
    stacks: ["Next.js", "Redux", "Laravel"],
  },
  {
    name: "Mail Me",
    image: "/mail-me-screenshot.png",
    imageAlt: "Mail Me: a topic menu beside a cartoon mailbox",
    description:
      "Write to your future self. Answer a few questions and get an AI-generated email in your inbox.",
    // liveSite: "https://mail-me.lexiechoi.com",
    backendGithubUrl: "https://github.com/cantek-international/mail-me-express",
    frontendGithubUrl: "https://github.com/cantek-international/mailme",
    workInProgress: false,
    stacks: ["Next.js", "Tailwind CSS", "Express.js"],
  },
  {
    name: "Chat App",
    image: "/chat-app-screenshot.png",
    imageAlt: "Chat App: a contact list beside a conversation",
    description: "Chat in real time, one to one or in a group.",
    // liveSite: "https://chat-app.lexiechoi.com",
    githubUrl: "https://github.com/lexiechoi852/chat-app",
    workInProgress: false,
    stacks: ["React", "Redux", "Nest.js", "Socket.IO", "Mongoose"],
  },
];

const Projects = (): JSX.Element => (
  <section className="relative py-18 lg:px-8 lg:pb-24" id="projects">
    <SectionHeading>Projects</SectionHeading>
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 xl:grid-cols-3">
      {projects.map((project) => (
        <article
          key={project.name}
          className="mx-auto flex w-full max-w-md flex-col overflow-hidden rounded-xl border border-line bg-card"
        >
          <Image
            priority
            alt={project.imageAlt}
            className="aspect-video w-full border-b border-line object-cover object-top"
            height={450}
            src={project.image}
            width={800}
          />
          <div className="flex grow flex-col gap-3 p-5">
            <div className="flex flex-wrap items-end gap-2">
              <h3 className="text-2xl font-bold">{project.name}</h3>
              {project.workInProgress ? <span>(Work In Progress)</span> : null}
            </div>
            <TagList tags={project.stacks} />
            <p>{project.description}</p>
            <div className="mt-auto flex flex-wrap gap-2 pt-2">
              {project.liveSite ? (
                <ButtonLink
                  primary
                  href={project.liveSite}
                  icon={<ExternalLinkIcon />}
                >
                  Live demo
                </ButtonLink>
              ) : null}
              {project.frontendGithubUrl ? (
                <ButtonLink
                  href={project.frontendGithubUrl}
                  icon={<GithubIcon />}
                >
                  Frontend
                </ButtonLink>
              ) : null}
              {project.backendGithubUrl ? (
                <ButtonLink
                  href={project.backendGithubUrl}
                  icon={<GithubIcon />}
                >
                  Backend
                </ButtonLink>
              ) : null}
              {project.githubUrl ? (
                <ButtonLink href={project.githubUrl} icon={<GithubIcon />}>
                  Code
                </ButtonLink>
              ) : null}
            </div>
          </div>
        </article>
      ))}
    </div>
    <Navigation showTop />
  </section>
);

export default Projects;
