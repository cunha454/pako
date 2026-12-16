import { Component, EventEmitter, Output } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { CampoDeSenha } from '../campo-de-senha/campo-de-senha';
import { senhaValidacao } from '../../validators/senha.validator';

@Component({
  selector: 'app-alterar-senha',
  imports: [ReactiveFormsModule, CampoDeSenha],
  templateUrl: './alterar-senha.modal.html',
  styleUrl: './alterar-senha.modal.css',
})
export class AlterarSenhaModal {

  @Output() fechar = new EventEmitter<void>();

  alterarSenhaForm = new FormGroup({
    senhaAtual: new FormControl('', Validators.required),
    senha: new FormControl('', [Validators.required, senhaValidacao]),
    confirmarSenha: new FormControl('', Validators.required)
  }, {
    validators: verificarCompatibilidadeSenha
  });

  alterarSenha(){
    this.alterarSenhaForm.markAllAsTouched();

    if (this.alterarSenhaForm.invalid){
      return;
    }
  }
}

function verificarCompatibilidadeSenha(control: AbstractControl): ValidationErrors|null{
  const senha = control.get('senha')?.value;
  const confirmarSenha = control.get('confirmarSenha')?.value;

  if (senha !== confirmarSenha){
    return { senhaNaoCompativel: true };
  }

  return null;
}