import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Header } from '../header/header';
import { LanguageService } from '../services/language-service';

@Component({
  selector: 'app-privacy',
  imports: [Header, RouterLink],
  templateUrl: './privacy.html',
  styleUrl: '../legal/legal.scss',
})
export class Privacy {
  protected readonly lang = inject(LanguageService);
}
