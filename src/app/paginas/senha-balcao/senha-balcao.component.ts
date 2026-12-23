import { Component } from '@angular/core';
import { CarrinhoService } from 'src/app/services/carrinho.service';

@Component({
  selector: 'app-senha-balcao',
  templateUrl: './senha-balcao.component.html',
  styleUrls: ['./senha-balcao.component.css']
})
export class SenhaBalcaoComponent {

  constructor(
    public carrinhoService: CarrinhoService
  ) {}

}
