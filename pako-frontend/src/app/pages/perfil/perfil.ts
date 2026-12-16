import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { telefoneValidacao } from '../../shared/validators/telefone.validator';
import { cepValidacaoFormato } from '../../shared/validators/cep-formato.validator';
import { ModalConfimacaoEmail } from '../../shared/components/confirmacao-de-email.modal/confirmacao-de-email.modal';
import { AlterarSenhaModal } from '../../shared/components/alterar-senha.modal/alterar-senha.modal';

@Component({
  selector: 'app-perfil',
  imports: [ReactiveFormsModule, ModalConfimacaoEmail, AlterarSenhaModal],
  templateUrl: './perfil.html',
  styleUrl: './perfil.css',
})
export class Perfil {
  editando = false;
  modalDescarteAberto = false;
  modalEmailAberto = false;
  modalSenhaAberto = false;

  estados = [
    'AC', 'AL', 'AP', 'AM', 'BA', 'CE',
    'DF', 'ES', 'GO', 'MA', 'MT', 'MS',
    'MG', 'PA', 'PB', 'PR', 'PE', 'PI',
    'RJ', 'RN', 'RS', 'RO', 'RR', 'SC',
    'SP', 'SE', 'TO'
  ];

  perfilForm = new FormGroup({
    identificacao: new FormGroup({
      tipoPessoa: new FormControl('fisica'),

      nomeCompleto: new FormControl(''),
      cpf: new FormControl(''),
      nomeComercial: new FormControl(''),

      nomeFantasia: new FormControl(''),
      cnpj: new FormControl(''),

      telefone: new FormControl('', [Validators.required, telefoneValidacao]),
      email: new FormControl('', [Validators.required, Validators.email])
    }),

    endereco: new FormGroup({
      cep: new FormControl('', [Validators.required, cepValidacaoFormato]),
      rua: new FormControl('', Validators.required),
      numero: new FormControl('', Validators.required),
      bairro: new FormControl('', Validators.required),
      cidade: new FormControl('', Validators.required),
      uf: new FormControl('', Validators.required),
      complemento: new FormControl('')
    })
  });

  editarPerfil(){
    const identificacao = this.perfilForm.controls.identificacao;

    if (identificacao.controls.tipoPessoa.value === 'fisica'){
      identificacao.controls.nomeCompleto.setValidators(Validators.required);
      identificacao.controls.nomeFantasia.clearValidators();
    } else {
      identificacao.controls.nomeFantasia.setValidators(Validators.required);
      identificacao.controls.nomeCompleto.clearValidators();
    }

    identificacao.controls.nomeCompleto.updateValueAndValidity();
    identificacao.controls.nomeFantasia.updateValueAndValidity();

    this.editando = true;
  }

  cancelarEdicao(){
    if (this.perfilForm.dirty){
      this.modalDescarteAberto = true;
    } else {
      this.editando = false;
    }
  }

  descartarAlteracoes(){
    const tipoPessoa = this.perfilForm.controls.identificacao.controls.tipoPessoa.value;

    this.perfilForm.reset({
      identificacao: {
        tipoPessoa: tipoPessoa
      }
    });

    this.modalDescarteAberto = false;
    this.editando = false;
  }

  salvarAlteracoes(){
    this.perfilForm.markAllAsTouched();

    if (this.perfilForm.invalid){
      return;
    }

    if (this.perfilForm.controls.identificacao.controls.email.dirty){
      this.modalEmailAberto = true;
    }
  }
}