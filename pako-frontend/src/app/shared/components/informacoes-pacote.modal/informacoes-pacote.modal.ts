import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-informacoes-pacote',
  imports: [],
  templateUrl: './informacoes-pacote.modal.html',
  styleUrl: './informacoes-pacote.modal.css',
})
export class InformacoesPacoteModal {
  @Output() fechar = new EventEmitter<void>();
}
