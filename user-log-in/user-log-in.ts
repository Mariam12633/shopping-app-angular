import { Component } from '@angular/core';
import { ShoppingService } from '../services/shopping-service';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-log-in',
  standalone: true,
  imports: [
    RouterLink,
    FormsModule,
    CommonModule
  ],
  templateUrl: './user-log-in.html',
  styleUrl: './user-log-in.css',
})
export class UserLogIn {

  NewtUser = '';
  Newpassworld = '';
  message = '';

  constructor(
    private shoppingService: ShoppingService,
    private router: Router
  ) {}

  AddUser() {

    this.message = this.shoppingService.AddUser(
      this.NewtUser,
      this.Newpassworld
    );

    if (!this.message) {
      this.router.navigate(['/shopping']);
    }
  }
}