import { NgFor, NgIf } from '@angular/common';
import { ChangeDetectionStrategy, Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectsComponent {

  selectedProject: any = null;

  projects = [
    {
      title: 'AI Support Chatbot',
      bullets: [
        'Developed using Gemini API',
        'Built secure Flask APIs',
        'Handled real-time user queries',
        'Implemented MongoDB for data storage',
        'Designed user friendly frontend interface',
      ],
      tech: ['HTML/CSS', 'JavaScript', 'Flask', 'MongoDB', 'REST API']
    },
    {
      title: 'Food Delivery Web App',
      bullets: [
        'Built responsive frontend with HTML/CSS/JS',
        'Implemented PHP backend with MySQL',
        'Razerpay integration for payments'
      ],
      tech: ['HTML/CSS/JS', 'PHP', 'MySQL']
    },
    {
      title: 'E-commerce Clothing Store',
      bullets: [
        'Built responsive frontend with HTML/CSS/JS and Backend with PHP and MySQL',
        'Implemented user simple authentication and product management',
        'Razerpay integration for payments',
        'Designed database schema for products, users, and orders'
      ],
      tech: ['HTML/CSS/JS', 'PHP', 'MySQL']
    },
    {
      title: 'Movie Information Website',
      bullets: [
        'Built responsive frontend with HTML/CSS/JS and PHP backend with MySQL',
        'Designed database schema for movies, genres, and ratings'
      ],
      tech: ['HTML/CSS/JS', 'PHP', 'MySQL']
    }
  ];

  openProject(project: any) {
    this.selectedProject = project;
  }

  close() {
    this.selectedProject = null;
  }


  trackByTitle(index: number, project: any) {
    return project.title;
  }

  @HostListener('document:keydown.escape')
  onEscPressed() {
    if (this.selectedProject) {
      this.close();
    }
  }
}
