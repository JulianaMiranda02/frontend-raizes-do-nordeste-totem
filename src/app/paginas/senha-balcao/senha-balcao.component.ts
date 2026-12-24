import { Component, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { CarrinhoService } from 'src/app/services/carrinho.service';

@Component({
  selector: 'app-senha-balcao',
  templateUrl: './senha-balcao.component.html',
  styleUrls: ['./senha-balcao.component.css'],
})
export class SenhaBalcaoComponent {
  constructor(
    public carrinhoService: CarrinhoService,
    private router: Router,
  ) {}

  senha = '';

ngOnInit() {
  this.gerarSenha();
}

gerarSenha() {
  const numero = Math.floor(Math.random() * 99) + 1;

  this.senha = 'R-' + String(numero).padStart(2, '0');
}

  imprimir() {
    this.carrinhoService.limparCarrinho();
    this.router.navigate(['/volte-sempre']);
  }
}
