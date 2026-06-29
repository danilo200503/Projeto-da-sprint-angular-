import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginFormComponent } from '../../components/login-form/login-form.component';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-login',
  imports: [CommonModule, LoginFormComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {
  themeService = inject(ThemeService);

  ngOnInit() {
    this.themeService.init();
  }

  get isDark() { return this.themeService.isDark(); }

  toggleTheme() {
    this.themeService.toggle();
    localStorage.setItem('ford-theme', this.isDark ? 'dark' : 'light');
  }
}
