import { NgFor } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [NgFor],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkillsComponent {
  skills = [
    { name: 'Angular' },
    { name: 'Flask' },
    { name: 'MongoDB' },
    { name: 'Java' },
    { name: 'CSS' },
    { name: 'SQL' },
    { name: 'Python' },
    { name: 'C/C++' },
    { name: 'Express' },
    { name: 'Php' },
    { name: 'Git' },
    { name: 'GitHub' },
  ];
}
