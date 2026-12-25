import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink],
  template: `
    <nav class="navbar">
      <div class="nav-brand">
        <a routerLink="/">SHOP.CO</a>
      </div>
      <div class="nav-links">
        <a routerLink="/">Products</a>
        <a routerLink="/cart">Cart</a>
      </div>
    </nav>
    <router-outlet></router-outlet>
  `,
  styles: [`
    .navbar {
      display: flex;
      justify-content: space-between;
      padding: 1rem 2rem;
      background: #fff;
      border-bottom: 1px solid #ddd;
    }
    .nav-brand a {
      font-weight: bold;
      font-size: 1.5rem;
      text-decoration: none;
      color: #333;
    }
    .nav-links a {
      margin-left: 1rem;
      text-decoration: none;
      color: #333;
    }
  `]
})
export class AppComponent {
  title = 'shop';
}