import { Component, Input, inject } from '@angular/core';
import { ProjectData } from '../projectdata.model';
import { LanguageService } from '../../services/language-service';

@Component({
  selector: 'app-project',
  imports: [],
  templateUrl: './project.html',
  styleUrl: './project.scss',
})
export class Project {
  protected readonly lang = inject(LanguageService);

  @Input({ required: true }) project!: ProjectData;
}
