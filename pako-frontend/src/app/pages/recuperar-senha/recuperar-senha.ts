import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators
} from '@angular/forms';
import { senhaValidacao } from '../../shared/validators/senha.validator';
import { CampoDeSenha } from '../../shared/components/campo-de-senha/campo-de-senha';

@Component({
  selector: 'app-recuperar-senha',
  imports: [ReactiveFormsModule, CampoDeSenha, RouterLink],
  templateUrl: './recuperar-senha.html',
  styleUrl: './recuperar-senha.css',
})
export class RecuperarSenha {

  private router = inject(Router);

  emailVerificacao = false;
  aguardandoVerificacao = false;

  recuperarSenhaForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    senha: new FormControl('', [Validators.required, senhaValidacao]),
    confirmarSenha: new FormControl('', Validators.required)
  }, {
    validators: this.validarConfirmacaoSenha
  });

  validarConfirmacaoSenha(controle: AbstractControl): ValidationErrors | null {
    const senha = controle.get('senha')?.value;
    const confirmarSenha = controle.get('confirmarSenha')?.value;

    return senha === confirmarSenha
      ? null
      : { senhaNaoCompativel: true };
  }

  verificacaoSimuladaEmail(): void {
    if (
      this.recuperarSenhaForm.controls.email.invalid ||
      this.aguardandoVerificacao ||
      this.emailVerificacao
    ) {
      return;
    }

    this.aguardandoVerificacao = true;
  }

  confirmarVerificacaoSimulada(): void {
    if (!this.aguardandoVerificacao) {
      return;
    }

    this.aguardandoVerificacao = false;
    this.emailVerificacao = true;
  }

  alterarEmail(): void {
    this.aguardandoVerificacao = false;
    this.emailVerificacao = false;

    this.recuperarSenhaForm.controls.senha.reset();
    this.recuperarSenhaForm.controls.confirmarSenha.reset();
  }

  redefinirSenha(): void {
    if (
      !this.emailVerificacao ||
      this.recuperarSenhaForm.invalid
    ) {
      return;
    }

    this.recuperarSenhaForm.reset();

    this.emailVerificacao = false;
    this.aguardandoVerificacao = false;

    this.router.navigate(['/login']);
  }
}