import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  dataAtual = new Date();

  meses = [
    'Janeiro',
    'Fevereiro',
    'Março',
    'Abril',
    'Maio',
    'Junho',
    'Julho',
    'Agosto',
    'Setembro',
    'Outubro',
    'Novembro',
    'Dezembro'
  ];

  anos = Array.from(
    { length: 5 },
    (_, indice) => this.dataAtual.getFullYear() - indice
  );

  escala = [0, 1, 2, 3, 4, 5];

  dashboardForm = new FormGroup({
    graficoMensal: new FormGroup({
      ano: new FormControl(this.dataAtual.getFullYear(), {
        nonNullable: true
      })
    }),

    graficoDiario: new FormGroup({
      mes: new FormControl(this.dataAtual.getMonth(), {
        nonNullable: true
      }),
      ano: new FormControl(this.dataAtual.getFullYear(), {
        nonNullable: true
      })
    })
  });

  get diasDoMes(){
    const graficoDiario = this.dashboardForm.controls.graficoDiario;
    const mes = graficoDiario.controls.mes.value;
    const ano = graficoDiario.controls.ano.value;

    const quantidadeDias = new Date(ano, mes + 1, 0).getDate();

    return Array.from(
      { length: quantidadeDias },
      (_, indice) => indice + 1
    );
  }

  get periodoSelecionado(){
    const graficoDiario = this.dashboardForm.controls.graficoDiario;
    const mes = graficoDiario.controls.mes.value;
    const ano = graficoDiario.controls.ano.value;

    return `${this.meses[mes]} de ${ano}`;
  }
}