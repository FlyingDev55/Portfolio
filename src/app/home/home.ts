import { Component } from '@angular/core';
import { Hero } from '../hero/hero';
import { Header } from '../header/header';
import { Me } from '../me/me';
import { Skills } from '../skills/skills';
import { Projects } from '../projects/projects';
import { Feedback } from '../feedback/feedback';
import { Contact } from '../contact/contact';

@Component({
  selector: 'app-home',
  imports: [Hero, Header, Me, Skills, Projects, Feedback, Contact],
  templateUrl: './home.html',
})
export class Home {}
