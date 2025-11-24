import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-menu',
  imports: [CommonModule],
  templateUrl: './menu.html',
  styleUrl: './menu.css'
})
export class Menu {
constructor(private router: Router) {} 

  navigate() {
    this.router.navigate(['/login']);
  }
   navigatee() {
    this.router.navigate(['/home']);
  }
}
