import { Component, inject } from '@angular/core';
import { LanguageService } from '../services/language-service';
import { Socialmedia } from '../socialmedia/socialmedia';

@Component({
  selector: 'app-hero',
  imports: [Socialmedia],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  protected readonly lang = inject(LanguageService);

  scrollToSection(sectionId: string): void {
    const section = document.getElementById(sectionId);

    section?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }
}
