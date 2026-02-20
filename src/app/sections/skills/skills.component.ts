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
    { name: 'Angular', level: 85 },
    { name: 'Flask', level: 80 },
    { name: 'MongoDB', level: 75 },
    { name: 'Java', level: 70 },
    { name: 'CSS', level: 90 }
  ];

}
