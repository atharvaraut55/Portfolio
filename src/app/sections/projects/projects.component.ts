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
      title: 'AI Chatbot',
      shortDesc: 'Smart chatbot with NLP',
      description: 'An AI-powered chatbot integrated with WordPress and Flask backend.',
      tech: 'Angular, Flask, MongoDB'
    },
    {
      title: 'Weather App',
      shortDesc: 'Live weather tracking',
      description: 'Real-time weather app using public APIs.',
      tech: 'Angular, API, CSS'
    },
    {
      title: 'Realtime Chat',
      shortDesc: 'WebSocket based chat',
      description: 'Realtime chat system with authentication.',
      tech: 'Flask, WebSocket, MongoDB'
    },
    {
      title: 'Portfolio',
      shortDesc: 'Gamer style portfolio',
      description: 'Pixel-themed single page portfolio.',
      tech: 'Angular, CSS'
    },
    {
      title: 'Admin Panel',
      shortDesc: 'Secure admin dashboard',
      description: 'Admin panel with role-based access.',
      tech: 'Angular, JWT'
    },
    {
      title: 'API System',
      shortDesc: 'REST API backend',
      description: 'Secure REST APIs with authentication.',
      tech: 'Flask, MySQL'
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
