import { NgFor } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [NgFor],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.css'
})
export class ExperienceComponent {

  experiences = [
    {
      title: 'Frontend Developer Intern',
      company: 'Tech Company',
      duration: 'Jan 2024 – Jun 2024',
      points: [
        'Built Angular components with reusable architecture',
        'Improved UI performance and responsiveness',
        'Collaborated with backend team for API integration'
      ],
      tech: ['Angular', 'TypeScript', 'CSS', 'REST API']
    },
    {
      title: 'Full Stack Developer',
      company: 'Startup Project',
      duration: 'Jul 2024 – Present',
      points: [
        'Designed REST APIs using Flask',
        'Integrated MongoDB with secure authentication',
        'Deployed applications on cloud'
      ],
      tech: ['Flask', 'MongoDB', 'Angular', 'JWT']
    }
  ];

}
