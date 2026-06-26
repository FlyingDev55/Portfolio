import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Hero } from './hero/hero';
import { Me } from './me/me';
import { Skills } from './skills/skills';
import { Projects } from './projects/projects';
import { Feedback } from './feedback/feedback';
import { Contact } from './contact/contact';
import { Footer } from './footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Hero, Me, Skills, Projects, Feedback, Contact, Footer, Header],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('Portfolio');
}
import { Socialmedia } from './socialmedia/socialmedia';
