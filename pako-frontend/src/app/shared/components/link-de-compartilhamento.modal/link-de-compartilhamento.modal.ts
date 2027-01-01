import { Component, EventEmitter, inject, Output } from '@angular/core';
import { Clipboard, ClipboardModule } from '@angular/cdk/clipboard';
import { Router } from '@angular/router';

@Component({
  selector: 'app-link-de-compartilhamento',
  imports: [ClipboardModule],
  templateUrl: './link-de-compartilhamento.modal.html',
  styleUrl: './link-de-compartilhamento.modal.css',
})
export class LinkDeCompartilhamentoModal {
  @Output() fechar = new EventEmitter<void>();

  private clipboard = inject(Clipboard)

  copiarLink() {
    this.clipboard.copy('https://www.youtube.com/watch?v=xvFZjo5PgG0')
  }

  private router = inject(Router);
  
  redirecionar(){
    this.router.navigate(["/entregas-agendadas"])
  }

}