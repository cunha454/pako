import { Component, EventEmitter, Output } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-cancelar-encomenda',
  imports: [ReactiveFormsModule],
  templateUrl: './cancelar-encomenda.modal.html',
  styleUrl: './cancelar-encomenda.modal.css',
})
export class CancelarEncomendaModal {
  
  @Output() fechar = new EventEmitter<void>();

  motivo = new FormControl('', Validators.required)

  enviarMotivo(){
    this.motivo.markAllAsTouched();

    if (this.motivo.invalid) {
      return
    }
  }
}
