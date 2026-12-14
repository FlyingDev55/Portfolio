import { Component, inject } from '@angular/core';
import { ProjectData } from './projectdata.model';
import { Project } from './project/project';
import { LanguageService } from '../services/language-service';

export const PROJECTS: ProjectData[] = [
  {
    id: 1,
    title: { de: 'DA Bubble', en: 'DA Bubble' },
    duration: { de: '3 Wochen', en: '3 weeks' },
    description: {
      de: 'Diese App ist ein Slack-Klon. Sie vereinfacht die Kommunikation und Zusammenarbeit im Team mit einer intuitiven Oberfläche, Echtzeit-Nachrichten und einer übersichtlichen Organisation in Channels.',
      en: 'This app is a Slack clone. It revolutionises team communication and collaboration with its intuitive interface, real-time messaging and robust channel organisation.',
    },
    workProcess: {
      de: 'Ich habe das Projekt in wiederverwendbare Module und Komponenten aufgeteilt. Besonders wichtig waren mir Clean Code, einheitliche Benennung, Dokumentation und Wartbarkeit.',
      en: 'I structured the project into reusable modules and components. Special attention was paid to clean code, consistent naming, documentation and maintainability.',
    },
    groupExperience: {
      de: 'Das Projekt wurde im Team entwickelt. Ich habe an Komponenten, der Authentifizierung, den Nachrichtenfunktionen und der Anbindung von Frontend und Backend gearbeitet.',
      en: 'The project was developed as a team. I worked on components, authentication, messaging functionality and the connection between the frontend and backend.',
    },
    image: 'assets/project/bubbleproject.png',
    technologies: [
      { name: 'Angular', icon: 'assets/skills/angular.svg' },
      { name: 'TypeScript', icon: 'assets/skills/typescript.svg' },
      { name: 'Firebase', icon: 'assets/skills/firebase.svg' },
    ],
    liveUrl: 'https://example.com',
    githubUrl: 'https://example.com',
  },
  {
    id: 2,
    title: { de: 'El Pollo Loco', en: 'El Pollo Loco' },
    duration: { de: '4 Wochen', en: '4 weeks' },
    description: {
      de: 'Ein Jump-and-Run-Spiel, das objektorientiert aufgebaut ist. Hilf Pepe, die Hühner und ihren Endgegner, das Megahuhn, zu besiegen.',
      en: 'A jump-and-run game based on an object-oriented approach. Help Pepe to beat the chickens and their big boss, the Megachicken.',
    },
    workProcess: {
      de: 'Das Spiel ist in wiederverwendbare Klassen für Figuren, Gegner, Objekte und Animationen aufgeteilt.',
      en: 'The game was divided into reusable classes for characters, enemies, objects and animations.',
    },
    groupExperience: {
      de: 'Da ich immer gerne neue Technologien lerne, habe ich dieses Spiel allein entwickelt. Dabei habe ich viel über objektorientierte Programmierung und Spieleentwicklung gelernt.',
      en: 'As someone who is always keen to learn new technologies, I developed this game on my own. I learned a lot about object-oriented programming and game development.',
    },
    image: 'assets/project/el_pollo_loco.png',
    technologies: [
      { name: 'JavaScript', icon: 'assets/skills/javascript.svg' },
      { name: 'HTML', icon: 'assets/skills/html.svg' },
      { name: 'CSS', icon: 'assets/skills/css.svg' },
    ],
    liveUrl: 'https://example.com',
    githubUrl: 'https://example.com',
  },
  {
    id: 3,
    title: { de: 'Join', en: 'Join' },
    duration: { de: '4 Wochen', en: '4 weeks' },
    description: {
      de: 'Join ist eine Anwendung zur Aufgabenverwaltung, die vom Kanban-System inspiriert ist.',
      en: 'Join is a task management application inspired by the Kanban system.',
    },
    workProcess: {
      de: 'Das Projekt besteht aus wiederverwendbaren Komponenten, Formularen mit Validierung und einer Drag-and-Drop-Funktion.',
      en: 'The project contains reusable components, forms with validation and drag-and-drop functionality.',
    },
    groupExperience: {
      de: 'Die Anwendung wurde im Team entwickelt. Die Aufgaben waren auf klar abgegrenzte Funktionsbereiche verteilt.',
      en: 'The application was developed in a team. Responsibilities were divided into clearly defined feature areas.',
    },
    image: 'assets/project/join.png',
    technologies: [
      { name: 'Angular', icon: 'assets/skills/angular.svg' },
      { name: 'TypeScript', icon: 'assets/skills/typescript.svg' },
      { name: 'Firebase', icon: 'assets/skills/firebase.svg' },
    ],
    liveUrl: 'https://example.com',
    githubUrl: 'https://example.com',
  },
  {
    id: 4,
    title: { de: 'Laufendes Projekt', en: 'Ongoing Project' },
    duration: { de: 'In Entwicklung', en: 'In development' },
    description: {
      de: 'Dieses Projekt befindet sich gerade in der Entwicklung. Weitere Informationen folgen bald.',
      en: 'This project is currently under development. More information will follow soon.',
    },
    workProcess: {
      de: 'Die Anwendung entsteht Schritt für Schritt mit wiederverwendbaren Komponenten und einer skalierbaren Architektur.',
      en: 'The application is being developed step by step with reusable components and a scalable architecture.',
    },
    groupExperience: {
      de: 'Neue Funktionen, Technologien und Verbesserungen kommen laufend hinzu.',
      en: 'New features, technologies and improvements are continuously added.',
    },
    image: 'assets/project/commingsoon.png',
    technologies: [
      { name: '.NET', icon: 'assets/skills/dotnet.svg' },
      { name: 'Angular', icon: 'assets/skills/angular.svg' },
    ],
  },
];

@Component({
  selector: 'app-projects',
  imports: [Project],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  protected readonly lang = inject(LanguageService);

  activeProjectIndex = 0;

  readonly projects = PROJECTS;

  get activeProject(): ProjectData {
    return this.projects[this.activeProjectIndex];
  }

  selectProject(index: number): void {
    this.activeProjectIndex = index;
  }
}
