import { Component, HostListener, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageSwitch } from './language-switch/language-switch';
import { LanguageService } from '../services/language-service';
import { TranslationKey } from '../i18n/translations';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [LanguageSwitch, RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  protected readonly lang = inject(LanguageService);

  protected readonly links: { fragment: string; label: TranslationKey }[] = [
    { fragment: 'why-me', label: 'nav.whyMe' },
    { fragment: 'skills', label: 'nav.skills' },
    { fragment: 'projects', label: 'nav.projects' },
    { fragment: 'contact', label: 'nav.contact' },
  ];

  menuOpen = false;
  headerVisible = true;

  private lastScrollPosition = 0;

  @HostListener('window:scroll')
  onWindowScroll(): void {
    const currentScrollPosition = window.scrollY || document.documentElement.scrollTop;

    if (this.menuOpen) {
      this.headerVisible = true;
      this.lastScrollPosition = currentScrollPosition;
      return;
    }

    if (currentScrollPosition <= 20) {
      this.headerVisible = true;
    } else if (currentScrollPosition > this.lastScrollPosition) {
      this.headerVisible = false;
    } else if (currentScrollPosition < this.lastScrollPosition) {
      this.headerVisible = true;
    }

    this.lastScrollPosition = Math.max(currentScrollPosition, 0);
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
    this.headerVisible = true;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }
}
