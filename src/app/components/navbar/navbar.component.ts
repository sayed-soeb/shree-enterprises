import { Component, AfterViewInit, ViewChild, ElementRef } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  menuOpen = false;
  fullTagline: string = 'Building Your Dreams, Crafting Your Space';
  typedTagline: string = '';
  typingSpeed = 100; // milliseconds per character

  constructor() {}

  ngOnInit(): void {
    this.typeTagline(0);
  }

  typeTagline(index: number) {
    if (index < this.fullTagline.length) {
      this.typedTagline += this.fullTagline.charAt(index);
      setTimeout(() => this.typeTagline(index + 1), this.typingSpeed);
    }
  }


  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }
}
