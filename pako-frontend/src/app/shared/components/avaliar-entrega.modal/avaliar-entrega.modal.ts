import { Component, EventEmitter, Output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-avaliar-entrega',
  imports: [ReactiveFormsModule],
  templateUrl: './avaliar-entrega.modal.html',
  styleUrl: './avaliar-entrega.modal.css',
})
export class AvaliarEntregaModal {

  @Output() fechar = new EventEmitter<void>();

  avaliacao = new FormGroup({
    estrelas: new FormControl(0, {nonNullable: true, validators: [Validators.required, Validators.min(1), Validators.max(5)]}),
    comentario: new FormControl('')
  });

  enviarAvaliacao(){
    this.avaliacao.markAllAsTouched();

    if (this.avaliacao.invalid){
      return;
    }
  }
}
