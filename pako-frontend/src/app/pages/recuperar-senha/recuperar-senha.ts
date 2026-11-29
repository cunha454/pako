import { Component } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { senhaValidacao } from '../../shared/validators/senha.validator';
import { CampoDeSenha } from '../../shared/components/campo-de-senha/campo-de-senha';

@Component({
  selector: 'app-recuperar-senha',
  imports: [ReactiveFormsModule, CampoDeSenha],
  templateUrl: './recuperar-senha.html',
  styleUrl: './recuperar-senha.css',
})
export class RecuperarSenha {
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

  emailVerificacao = false;

  verificacaoSimuladaEmail(){
    this.emailVerificacao = !this.emailVerificacao;
  }
}