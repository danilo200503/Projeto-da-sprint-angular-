import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormControl, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { LoginService } from '../../services/login.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login-form.component.html',
  styleUrl: './login-form.component.css'
})
export class LoginFormComponent {
  loginService = inject(LoginService);
  router = inject(Router);
  loading = false;
  showPassword = false;

  loginForm = new FormGroup({
    nome: new FormControl('', [Validators.required]),
    senha: new FormControl('', [Validators.required]),
    lembrar: new FormControl(false)
  });

  onSubmitLogin() {
    const { nome, senha } = this.loginForm.value;
    if (!this.loginForm.valid || !nome || !senha) {
      alert('Existem campos vazios');
      return;
    }
    this.loading = true;
    this.loginService.login(nome, senha).subscribe({
      error: (err) => {
        this.loading = false;
        if (err.status === 401) {
          alert('Usuário ou senha incorretos');
        } else {
          alert('Erro no servidor! Tente novamente mais tarde...');
        }
      },
      next: () => {
        this.loading = false;
        this.router.navigate(['/home']);
      }
    });
  }
}
