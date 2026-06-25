import { Component } from '@angular/core';
import { ProjectData } from './projectdata.model';
import { Project } from './project/project';

@Component({
  selector: 'app-projects',
  imports: [Project],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  activeProjectIndex = 0;

  projects: ProjectData[] = [
    {
      id: 1,
      tabTitle: 'DA Bubble',
      title: 'DA Bubble',
      duration: '3 weeks',

      description:
        'This app is a Slack Clone App. It revolutionizes team communication and collaboration with its intuitive interface, real-time messaging and robust channel organization.',

      workProcess:
        'I structured the project into reusable modules and components. Special attention was paid to clean code, consistent naming, documentation and maintainability.',

      groupExperience:
        'The project was developed as a team. I worked on components, authentication, messaging functionality and the connection between the frontend and backend.',

      image: 'assets/projects/da-bubble.png',

      technologies: [
        {
          name: 'Angular',
          icon: 'assets/projects/technologies/angular.svg',
        },
        {
          name: 'TypeScript',
          icon: 'assets/projects/technologies/typescript.svg',
        },
        {
          name: 'Firebase',
          icon: 'assets/projects/technologies/firebase.svg',
        },
      ],

      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com/example/da-bubble',
    },
    {
      id: 2,
      tabTitle: 'Sharkie',
      title: 'Sharkie',
      duration: '4 weeks',

      description: 'Sharkie is a 2D browser game created with object-oriented JavaScript.',

      workProcess:
        'The game was divided into reusable classes for characters, enemies, objects and animations.',

      groupExperience:
        'This project was developed independently with a focus on object-oriented programming.',

      image: 'assets/projects/sharkie.png',

      technologies: [
        {
          name: 'JavaScript',
          icon: 'assets/projects/technologies/javascript.svg',
        },
        {
          name: 'HTML',
          icon: 'assets/projects/technologies/html.svg',
        },
        {
          name: 'CSS',
          icon: 'assets/projects/technologies/css.svg',
        },
      ],

      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com/example/sharkie',
    },
    {
      id: 3,
      tabTitle: 'Join',
      title: 'Join',
      duration: '4 weeks',

      description: 'Join is a task management application inspired by the Kanban system.',

      workProcess:
        'The project contains reusable components, forms, validation and drag-and-drop functionality.',

      groupExperience:
        'The application was developed in a team. Responsibilities were divided into clearly defined feature areas.',

      image: 'assets/projects/join.png',

      technologies: [
        {
          name: 'Angular',
          icon: 'assets/projects/technologies/angular.svg',
        },
        {
          name: 'TypeScript',
          icon: 'assets/projects/technologies/typescript.svg',
        },
        {
          name: 'Firebase',
          icon: 'assets/projects/technologies/firebase.svg',
        },
      ],

      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com/example/join',
    },
    {
      id: 4,
      tabTitle: 'Ongoing Project',
      title: 'Ongoing Project',
      duration: 'In development',

      description:
        'This project is currently under development. More information will follow soon.',

      workProcess:
        'The application is being developed step by step with reusable components and a scalable architecture.',

      groupExperience: 'New features, technologies and improvements are continuously added.',

      image: 'assets/projects/ongoing-project.png',

      technologies: [
        {
          name: '.NET',
          icon: 'assets/projects/technologies/dotnet.svg',
        },
        {
          name: 'Angular',
          icon: 'assets/projects/technologies/angular.svg',
        },
      ],
    },
  ];

  get activeProject(): ProjectData {
    return this.projects[this.activeProjectIndex];
  }

  selectProject(index: number): void {
    this.activeProjectIndex = index;
  }
}
