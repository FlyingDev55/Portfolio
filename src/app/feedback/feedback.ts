import { Component } from '@angular/core';

interface FeedbackData {
  name: string;
  project: string;
  quote: string;
  linkedInUrl: string;
}

@Component({
  selector: 'app-feedback',
  imports: [],
  templateUrl: './feedback.html',
  styleUrl: './feedback.scss',
})
export class Feedback {
  feedbacks: FeedbackData[] = [
    {
      name: 'Sahra Mueller',
      project: 'DA Bubble',
      quote:
        'Sahin had to develop, format and deliver content in collaboration with the team members. He is a reliable and friendly person.',
      linkedInUrl: 'https://www.linkedin.com/',
    },
    {
      name: 'James Rugman',
      project: 'Join',
      quote:
        'Sahin is a reliable and friendly person. Works in a structured way and writes clear code. I recommend him as a colleague.',
      linkedInUrl: 'https://www.linkedin.com/',
    },
    {
      name: 'Evelyn Marx',
      project: 'El Pollo Loco',
      quote:
        'He is a trustworthy teamplayer and can cope with the stress of deadlines. Structured work and clear code.',
      linkedInUrl: 'https://www.linkedin.com/',
    },
  ];
}
