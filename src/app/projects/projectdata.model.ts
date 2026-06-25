export interface ProjectData {
  id: number;
  tabTitle: string;
  title: string;
  duration: string;

  description: string;
  workProcess: string;
  groupExperience: string;

  image: string;

  technologies: Technology[];

  liveUrl?: string;
  githubUrl?: string;
}

export interface Technology {
  name: string;
  icon: string;
}
