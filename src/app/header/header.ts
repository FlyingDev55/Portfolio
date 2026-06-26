import { Component } from '@angular/core';
import { LanguageSwitch } from './language-switch/language-switch';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [LanguageSwitch],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  menuOpen = false;

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }
}
