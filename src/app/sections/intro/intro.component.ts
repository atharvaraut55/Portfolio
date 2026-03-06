import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  OnDestroy,
  OnInit,
} from '@angular/core';

@Component({
  selector: 'app-intro',
  standalone: true,
  imports: [],
  templateUrl: './intro.component.html',
  styleUrl: './intro.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IntroComponent implements OnInit, OnDestroy {
  // text = `> PLAYER CONNECTED \n> NAME: ATHARVA RAUT \n> SYSTEM READY \n"I take on work that challenges me,\nwhere I can learn and grow,\nand ideally does both."\n> `;
  text = `> PLAYER CONNECTED \n> NAME: ATHARVA RAUT \n> SYSTEM READY 
    \n"I can do whatever you need, as long as I'm learning something or getting paid well enough for my time — preferably both."\n> `;

  displayedText = '';
  private index = 0;
  private timeoutId: ReturnType<typeof setTimeout> | null = null;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.type();
  }

  ngOnDestroy() {
    if (this.timeoutId) clearTimeout(this.timeoutId);
  }

  private type() {
    if (this.index < this.text.length) {
      this.displayedText += this.text[this.index++];
      this.cdr.markForCheck(); // tell Angular to re-render this view
      this.timeoutId = setTimeout(() => this.type(), 35);
    }
  }

  openResume() {
    window.open('../../../assets/resume/resume_atharva_raut.pdf', '_blank');
  }

  scrollToContact() {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }

  openLink(url: string) {
    window.open(url, '_blank');
  }
}
