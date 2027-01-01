import { Component, EventEmitter, Output } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-confirmacao-de-email',
  imports: [ReactiveFormsModule],
  templateUrl: './confirmacao-de-email.modal.html',
  styleUrl: './confirmacao-de-email.modal.css',
})
export class ModalConfimacaoEmail {

  @Output() fechar = new EventEmitter<void>();

  codigo = new FormControl('', {
    nonNullable: true,
    validators: [
      Validators.required,
      Validators.pattern(/^\d{6}$/)
    ]
  });

  verificarCodigo() {
    this.codigo.markAsTouched();

    if (this.codigo.invalid) {
      return;
    }
  }
}