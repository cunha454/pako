import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { cepValidacaoFormato } from '../../shared/validators/cep-formato.validator';

@Component({
  selector: 'app-simular-frete',
  imports: [ReactiveFormsModule],
  templateUrl: './simular-frete.html',
  styleUrl: './simular-frete.css',
})
export class SimularFrete {
  simularFreteForm = new FormGroup({
    altura: new FormControl('', [Validators.required, Validators.min(0.1)]),
    largura: new FormControl('', [Validators.required, Validators.min(0.1)]),
    comprimento: new FormControl('', [Validators.required, Validators.min(0.1)]),
    peso: new FormControl('', [Validators.required, Validators.min(0.1)]),
    cepDestinatario: new FormControl('', [Validators.required, cepValidacaoFormato])
  });

  painelResultado = false;

  consultarValorEPrazo(){
    this.simularFreteForm.markAllAsTouched;

    if (this.simularFreteForm.invalid){
      return;
    }

    this.painelResultado = true;
  }

  limparFormulario(){
    this.simularFreteForm.reset();
    this.painelResultado = false;
  }


}
