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

      image: 'assets/project/bubbleproject.png',

      technologies: [
        {
          name: 'Angular',
          icon: 'assets/skills/angular.svg',
        },
        {
          name: 'TypeScript',
          icon: 'assets/skills/typescript.svg',
        },
        {
          name: 'Firebase',
          icon: 'assets/skills/firebase.svg',
        },
      ],

      liveUrl: 'https://example.com',
      githubUrl: 'https://example.com',
    },
    {
      id: 2,
      tabTitle: 'El Pollo Loco',
      title: 'El Pollo Loco',
      duration: '4 weeks',

      description:
        'A simple Jump-and-Run game based on an object-orioented approach. Help Pepe to beat the chickens and their bigboss Megachicken.',

      workProcess:
        'The game was divided into reusable classes for characters, enemies, objects and animations.',

      groupExperience:
        'As someone who is always trying to learn new technologies, I developed this game on my own. I learned a lot about object-oriented programming and game development.',

      image: 'assets/project/el_pollo_loco.png',

      technologies: [
        {
          name: 'JavaScript',
          icon: 'assets/skills/javascript.svg',
        },
        {
          name: 'HTML',
          icon: 'assets/skills/html.svg',
        },
        {
          name: 'CSS',
          icon: 'assets/skills/css.svg',
        },
      ],

      liveUrl: 'https://example.com',
      githubUrl: 'https://example.com',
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

      image: 'assets/project/join.png',

      technologies: [
        {
          name: 'Angular',
          icon: 'assets/skills/angular.svg',
        },
        {
          name: 'TypeScript',
          icon: 'assets/skills/typescript.svg',
        },
        {
          name: 'Firebase',
          icon: 'assets/skills/firebase.svg',
        },
      ],

      liveUrl: 'https://example.com',
      githubUrl: 'https://example.com',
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

      image: 'assets/project/commingsoon.png',

      technologies: [
        {
          name: '.NET',
          icon: 'assets/skills/dotnet.svg',
        },
        {
          name: 'Angular',
          icon: 'assets/skills/angular.svg',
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
