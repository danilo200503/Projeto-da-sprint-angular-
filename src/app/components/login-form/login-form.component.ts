import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { inject } from '@angular/core';
import { LoginService } from '../../services/login.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-login-form',
  imports: [ReactiveFormsModule],
  templateUrl: './login-form.component.html',
  styleUrl: './login-form.component.css'
})
export class LoginFormComponent {
  loginService = inject(LoginService)
  router = inject(Router)

  loginForm = new FormGroup({
    nome : new FormControl("", [Validators.required]),
    senha : new FormControl("", [Validators.required]),
  })
 onSubmitLogin(){
  const{nome, senha} = this.loginForm.value
      if(!this.loginForm.valid || !nome || !senha){ 
        alert("Existem campos vazios ")
        return
}
  this.loginService.login(nome, senha).subscribe({
  
    error: (err) => {
      if (err.status=== 401) {
        alert("Usuário ou senha incorretos")
        return
      }
      
        alert("Erro no servidor! tente novamente mais tarde...")
     
    }, next: () => {
      this.router.navigate(['/home']);
    }
  })
}
}