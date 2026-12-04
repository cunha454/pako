import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-entregas-agendadas',
  imports: [ReactiveFormsModule],
  templateUrl: './entregas-agendadas.html',
  styleUrl: './entregas-agendadas.css',
})
export class EntregasAgendadas {

  entregasAgendadasForm = new FormGroup({
    codigoOuCliente: new FormControl(''),
    status: new FormControl(''),
    ordenacao: new FormControl('coleta-mais-proxima')
  });

  limparTexto() {
    this.entregasAgendadasForm.controls.codigoOuCliente.setValue('');
  }

  limparFiltros() {
    this.entregasAgendadasForm.reset({
      codigoOuCliente: '',
      status: '',
      ordenacao: 'coleta-mais-proxima'
    });
  }
}