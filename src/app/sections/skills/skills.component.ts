import { NgFor } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [NgFor],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SkillsComponent {

  skills = [
    { name: 'Angular', level: 65 },
    { name: 'Flask', level: 40 },
    { name: 'MongoDB', level: 35 },
    { name: 'Java', level: 50 },
    { name: 'CSS', level: 70 },
    { name: 'SQL', level: 55 },
    { name: 'Python', level: 50 },
    { name: 'C/C++', level: 60 },
    { name: 'Express', level: 60 },
    { name: 'Php', level: 70 },
    { name: 'Git', level: 30 },
    { name: 'GitHub', level: 40 }
  ];

}
