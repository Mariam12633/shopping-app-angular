import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ShoppingService } from '../services/shopping-service';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule,
    RouterLink
  ],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class Users {

  currentUser = '';
  passworld = '';
  message = '';

  constructor(
    private router: Router,
    private shoppingService: ShoppingService
  ) {}

  check() {

    const name = this.currentUser.trim();

    if (!name || !this.passworld.trim()) {
      this.message = 'Please fill in both fields.';
      return;
    }

    const user = this.shoppingService
      .getUsers()
      .find(u => u.username.trim() === name);

    if (!user || user.password !== this.passworld) {
      this.message = 'Invalid username or password.';
      this.passworld = '';
      return;
    }

    this.shoppingService.selectUser(user.username);

    this.router.navigate(['/shopping']);
  }
}