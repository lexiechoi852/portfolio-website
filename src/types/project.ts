export interface Project {
  name: string;
  image: string;
  imageAlt: string;
  description: string;
  liveSite?: string;
  backendGithubUrl?: string;
  frontendGithubUrl?: string;
  githubUrl?: string;
  workInProgress: boolean;
  stacks: string[];
}
