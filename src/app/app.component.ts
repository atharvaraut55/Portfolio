import { Component, HostListener } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './sidebar/sidebar.component';
import { IntroComponent } from './sections/intro/intro.component';
import { ContactComponent } from './sections/contact/contact.component';
import { ProjectsComponent } from './sections/projects/projects.component';
import { SkillsComponent } from './sections/skills/skills.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, IntroComponent, ContactComponent, ProjectsComponent, SkillsComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

  @HostListener('window:scroll')
  onScroll() {
    document.querySelectorAll('.reveal').forEach(el => {
      const top = el.getBoundingClientRect().top;
      if (top < window.innerHeight - 100) {
        el.classList.add('active');
      }
    });

    this.horizontalScroll();
    // this.scrollProjects();
    // this.revealSections();
  }

  horizontalScroll() {
    const track = document.querySelector('.project-track') as HTMLElement;
    if (!track) return;

    const rect = track.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      track.scrollLeft += 2;
    }
  }


  revealSections() {
    document.querySelectorAll('.reveal').forEach(el => {
      const top = el.getBoundingClientRect().top;
      if (top < window.innerHeight - 100) {
        el.classList.add('active');
      }
    });
  }

  scrollProjects() {
    const section = document.getElementById('projects');
    const track = document.querySelector('.project-track') as HTMLElement;
    if (!section || !track) return;

    const rect = section.getBoundingClientRect();
    if (rect.top <= 0 && rect.bottom >= window.innerHeight) {
      track.scrollLeft += 5;
    }
  }




}
