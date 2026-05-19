import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-confirmation',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './confirmation.html',
  styleUrl: './confirmation.css'
})
export class ConfirmationComponent {

  name: string = 'User';
  total: number = 0;

  constructor(private router: Router) {

    const nav = this.router.getCurrentNavigation();

    const state = nav?.extras.state as {
      name: string,
      total: number
    };

    if (state) {
      this.name = state.name;
      this.total = state.total;
    }
  }
}