import { Component, Input } from '@angular/core';
import { ProjectData } from '../projectdata.model';

@Component({
  selector: 'app-project',
  imports: [],
  templateUrl: './project.html',
  styleUrl: './project.scss',
})
export class Project {
  @Input({ required: true }) project!: ProjectData;
}
