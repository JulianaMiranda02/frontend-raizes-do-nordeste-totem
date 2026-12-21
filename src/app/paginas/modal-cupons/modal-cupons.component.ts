import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-modal-cupons',
  templateUrl: './modal-cupons.component.html',
  styleUrls: ['./modal-cupons.component.css']
})
export class ModalCuponsComponent {

  cuponsDisponiveis = [
    {
      codigo: 'NORDESTE10',
      descricao: '10% de desconto'
    },
    
    {
      codigo: 'BEMVINDO5',
      descricao: 'R$ 5,00 de desconto'
    }
  ];

   constructor(
    public dialogRef: MatDialogRef<ModalCuponsComponent>
  ) {}

  selecionarCupom(codigo: string) {
    this.dialogRef.close(codigo);
  }

}
