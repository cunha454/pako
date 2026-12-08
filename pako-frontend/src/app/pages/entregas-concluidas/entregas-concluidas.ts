import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-entregas-concluidas',
  imports: [ReactiveFormsModule],
  templateUrl: './entregas-concluidas.html',
  styleUrl: './entregas-concluidas.css',
})
export class EntregasConcluidas {
  entregasConcluidasForm = new FormGroup({
    codigoOuCliente: new FormControl(''),
    statusAvaliacao: new FormControl(''),
    periodoInicial: new FormControl(''),
    periodoFinal: new FormControl('')
  });


  limparFiltros() {
    this.entregasConcluidasForm.reset({
      codigoOuCliente: '',
      statusAvaliacao: '',
    })
}

abaSelecionada = signal<'concluidas' | 'canceladas'>('concluidas');

alternarAba(aba: 'concluidas' | 'canceladas'): void {
    this.abaSelecionada.set(aba);
}
}
