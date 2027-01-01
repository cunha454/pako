import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-ver-avaliacao',
  imports: [],
  templateUrl: './ver-avaliacao.modal.html',
  styleUrl: './ver-avaliacao.modal.css',
})
export class VerAvaliacaoModal {

  @Output() fechar = new EventEmitter<void>();

}