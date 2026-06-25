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
        'Claudia had to develop, format and deliver content in collaboration with the team members. She is a reliable and friendly person.',
      linkedInUrl: 'https://www.linkedin.com/',
    },
    {
      name: 'James Rugman',
      project: 'Join',
      quote:
        'Claudia is a reliable and friendly person. Works in a structured way and writes clear code. I recommend her as a colleague.',
      linkedInUrl: 'https://www.linkedin.com/',
    },
    {
      name: 'Evelyn Marx',
      project: 'Sharkie',
      quote:
        'She is a trustworthy teamplayer and can cope with the stress of deadlines. Structured work and clear code.',
      linkedInUrl: 'https://www.linkedin.com/',
    },
  ];
}
