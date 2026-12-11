import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CampoDeSenha } from '../../shared/components/campo-de-senha/campo-de-senha';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink, CampoDeSenha],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private router = inject(Router)

  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    senha: new FormControl('', Validators.required)
  });

  onSubmit(){
    if (this.loginForm.valid){
      console.log("Sucesso")
      this.router.navigate(["/dashboard"]);
    } else {
      console.log("Falha")
      this.loginForm.markAllAsTouched()
    }
  }
}
