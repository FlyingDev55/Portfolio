import { Component, inject } from '@angular/core';
import { LanguageService, LocalizedText } from '../services/language-service';

interface FeedbackData {
  name: string;
  project: string;
  quote: LocalizedText;
  linkedInUrl: string;
}

@Component({
  selector: 'app-feedback',
  imports: [],
  templateUrl: './feedback.html',
  styleUrl: './feedback.scss',
})
export class Feedback {
  protected readonly lang = inject(LanguageService);

  readonly feedbacks: FeedbackData[] = [
    {
      name: 'Sahra Mueller',
      project: 'DA Bubble',
      quote: {
        de: 'Sahin hat gemeinsam mit dem Team Inhalte entwickelt, aufbereitet und geliefert. Er ist zuverlässig und freundlich.',
        en: 'Sahin had to develop, format and deliver content in collaboration with the team members. He is a reliable and friendly person.',
      },
      linkedInUrl: 'https://www.linkedin.com/',
    },
    {
      name: 'James Rugman',
      project: 'Join',
      quote: {
        de: 'Sahin ist zuverlässig und freundlich. Er arbeitet strukturiert und schreibt verständlichen Code. Ich empfehle ihn als Kollegen.',
        en: 'Sahin is a reliable and friendly person. He works in a structured way and writes clear code. I recommend him as a colleague.',
      },
      linkedInUrl: 'https://www.linkedin.com/',
    },
    {
      name: 'Evelyn Marx',
      project: 'El Pollo Loco',
      quote: {
        de: 'Er ist ein vertrauenswürdiger Teamplayer und behält auch unter Termindruck die Ruhe. Strukturierte Arbeit und sauberer Code.',
        en: 'He is a trustworthy team player and copes well with the pressure of deadlines. Structured work and clean code.',
      },
      linkedInUrl: 'https://www.linkedin.com/',
    },
  ];
}
