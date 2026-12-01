import { Component, EventEmitter, inject, Output } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-link-de-compartilhamento',
  imports: [],
  templateUrl: './link-de-compartilhamento.modal.html',
  styleUrl: './link-de-compartilhamento.modal.css',
})
export class LinkDeCompartilhamentoModal {
  @Output() fechar = new EventEmitter<void>();

  copiarLink() {

  }

  private router = inject(Router);
  
  redirecionar(){
    this.router.navigate(["/entregas-agendadas"])
  }

}