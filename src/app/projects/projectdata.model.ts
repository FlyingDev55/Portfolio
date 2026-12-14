import { LocalizedText } from '../services/language-service';

export interface ProjectData {
  id: number;
  title: LocalizedText;
  duration: LocalizedText;

  description: LocalizedText;
  workProcess: LocalizedText;
  groupExperience: LocalizedText;

  image: string;

  technologies: Technology[];

  liveUrl?: string;
  githubUrl?: string;
}

export interface Technology {
  name: string;
  icon: string;
}
