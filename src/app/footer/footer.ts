import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Socialmedia } from '../socialmedia/socialmedia';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, Socialmedia],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  readonly currentYear = new Date().getFullYear();
}
