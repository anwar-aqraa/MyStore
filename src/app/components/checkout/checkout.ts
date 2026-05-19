import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css'
})
export class CheckoutComponent {

  fullName = '';
  address = '';
  creditCard = '';

  constructor(private router: Router) {}

  // validation card = 16 digits only numbers
  isValidCard(): boolean {
    const regex = /^[0-9]{16}$/;
    return regex.test(this.creditCard);
  }

  isFormValid(): boolean {
    return (
      this.fullName.trim().length >= 3 &&
      this.address.trim().length >= 5 &&
      this.isValidCard()
    );
  }

  submitForm(): void {

  if (!this.isFormValid()) {
    alert('Please fill all fields correctly');
    return;
  }

  const total = 299.94; // لاحقًا ممكن تجيبه من cart service

  this.router.navigate(['/confirmation'], {
    state: {
      name: this.fullName,
      total: total
    }
  });
}
}