import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../../services/theme.service';
import { LoginService } from '../../services/login.service';

@Component({
  selector: 'app-menu',
  imports: [CommonModule],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css'
})
export class MenuComponent {
  router = inject(Router);
  themeService = inject(ThemeService);
  loginService = inject(LoginService);

  goToDashboard() {
    this.router.navigate(['/dashboard']);
  }

  goToHome() {
    this.router.navigate(['/home']);
  }

  logout() {
    this.loginService.logout();
    this.router.navigate(['/login']);
  }

  toggleTheme() {
    this.themeService.toggle();
    localStorage.setItem('ford-theme', this.themeService.isDark() ? 'dark' : 'light');
  }

  get isDark() {
    return this.themeService.isDark();
  }
}
