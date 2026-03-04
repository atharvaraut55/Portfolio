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

  text2 = `> PLAYER CONNECTED 
  > NAME: ATHARVA RAUT 
  > SYSTEM READY \n
"I take on work that challenges me where I can learn and grow,
rewards my time fairly,
and ideally does both."
> `;

  displayedText = '';
  index = 0;

  ngOnInit() {
    this.type();
    this.calculateXP();
  }

  type() {
    if (this.index < this.text2.length) {
      this.displayedText += this.text2[this.index++];
      setTimeout(() => this.type(), 40);
    }
  }

  openResume() {
    window.open('../../../assets/resume/test.pdf', '_blank');
  }

  scrollToContact() {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }


  totalXP = 0;

  calculateXP() {
    // Same levels as Skills component
    const skillsXP = [85, 80, 75, 70, 90];
    this.totalXP = skillsXP.reduce((a, b) => a + b, 0);
  }

  openLink(url: string) {
    window.open(url, '_blank');
  }

}
