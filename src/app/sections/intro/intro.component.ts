import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-intro',
  standalone: true,
  imports: [],
  templateUrl: './intro.component.html',
  styleUrl: './intro.component.css'
})
export class IntroComponent implements OnInit {


  text = `> PLAYER CONNECTED \n
> NAME: ATHARVA \n
> ROLE: FULL STACK DEVELOPER \n
> SYSTEM READY \n
> `;

  displayedText = '';
  index = 0;

  ngOnInit() {
    this.type();
  }

  type() {
    if (this.index < this.text.length) {
      this.displayedText += this.text[this.index++];
      setTimeout(() => this.type(), 40);
    }
  }

  openResume() {
    window.open('../../../assets/resume/test.pdf', '_blank');
  }

  scrollToContact() {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }

}
