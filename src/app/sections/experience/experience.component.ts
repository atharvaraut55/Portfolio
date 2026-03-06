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
      title: 'Project Intern',
      company: 'SPPU Research Park Foundation',
      duration: 'December 2025 – Present',
      points: [
        'Built AI support chatbot for research park foundation website',
        'Improved UI performance and responsiveness',
        'Collaborated with backend team for API integration'
      ],
      tech: ['FLask', 'Python', 'HTML/CSS', 'REST API']
    },
    {
      title: 'Web Developer Intern',
      company: 'Sarhad College',
      duration: 'October 2024 – March 2025',
      points: [
        'Developed a PHP/MySQL-based system for student login and transfer certificate generation.',
        'Improved UI/UX using HTML/CSS for better student navigation',
        'Designed backend database structure'
      ],
      tech: ['PHP', 'MySQL', 'HTML/CSS']
    }
  ];

}
