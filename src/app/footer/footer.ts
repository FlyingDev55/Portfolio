import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Socialmedia } from '../socialmedia/socialmedia';
import { LanguageService } from '../services/language-service';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, Socialmedia],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  protected readonly lang = inject(LanguageService);

  readonly currentYear = new Date().getFullYear();
}
