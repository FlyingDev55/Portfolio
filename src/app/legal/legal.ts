import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Header } from '../header/header';
import { LanguageService } from '../services/language-service';

@Component({
  selector: 'app-legal',
  imports: [Header, RouterLink],
  templateUrl: './legal.html',
  styleUrl: './legal.scss',
})
export class Legal {
  protected readonly lang = inject(LanguageService);
}
