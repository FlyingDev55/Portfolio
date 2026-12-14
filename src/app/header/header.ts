import { Component, HostListener } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageSwitch } from './language-switch/language-switch';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [LanguageSwitch, RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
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
