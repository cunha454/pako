import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LinkDeCompartilhamentoModal } from '../../shared/components/link-de-compartilhamento.modal/link-de-compartilhamento.modal';

@Component({
  selector: 'app-nova-encomenda',
  imports: [ ReactiveFormsModule, LinkDeCompartilhamentoModal],
  templateUrl: './nova-encomenda.html',
  styleUrl: './nova-encomenda.css',
})
export class NovaEncomenda {
  novaEncomendaForm = new FormGroup({
    altura: new FormControl('', [Validators.required, Validators.min(0.1)]),
    largura: new FormControl('', [Validators.required, Validators.min(0.1)]),
    comprimento: new FormControl('', [Validators.required, Validators.min(0.1)]),
    peso: new FormControl('', [Validators.required, Validators.min(0.1)]),
    fragil: new FormControl(false),
    posicaoHorizontal: new FormControl(false),
    perecivel: new FormControl(false)
  });

  modalLink = false;

  abrirLinkDeCompartilhamento(){
    this.novaEncomendaForm.markAllAsTouched();

    if (this.novaEncomendaForm.invalid){
      return;
    }

    this.modalLink = true;
  }


}
