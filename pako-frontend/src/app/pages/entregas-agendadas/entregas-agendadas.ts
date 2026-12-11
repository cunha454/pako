import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CancelarEncomendaModal } from '../../shared/components/cancelar-encomenda.modal/cancelar-encomenda.modal';
import { AvaliarEntregaModal } from '../../shared/components/avaliar-entrega.modal/avaliar-entrega.modal';
import { VerAvaliacaoModal } from '../../shared/components/ver-avaliacao.modal/ver-avaliacao.modal';

@Component({
  selector: 'app-entregas-agendadas',
  imports: [ReactiveFormsModule, CancelarEncomendaModal, AvaliarEntregaModal, VerAvaliacaoModal],
  templateUrl: './entregas-agendadas.html',
  styleUrl: './entregas-agendadas.css',
})
export class EntregasAgendadas {
  modalCancelamentoAberto = false;
  modalAvaliarAberto = false;
  modalVerAvaliacao = false;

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