// Importa os recursos necessários do Angular
import { Component, OnDestroy } from '@angular/core';

// Importa o Router para realizar a navegação entre páginas
import { Router } from '@angular/router';

// Importa o serviço responsável pelo gerenciamento do carrinho
import { CarrinhoService } from 'src/app/services/carrinho.service';

@Component({
  selector: 'app-senha-balcao',
  templateUrl: './senha-balcao.component.html',
  styleUrls: ['./senha-balcao.component.css'],
})

// Classe responsável pelo funcionamento da tela de senha do balcão
export class SenhaBalcaoComponent {
  constructor(
    public carrinhoService: CarrinhoService, // Permite acessar as funcionalidades do carrinho
    private router: Router, // Permite realizar a navegação entre as páginas
  ) {}

  // Variável que armazena a senha gerada para o pedido
  senha = '';

  // Método executado durante a inicialização do componente
  ngOnInit() {
    this.gerarSenha(); // Chama o método responsável por gerar uma nova senha
  }

  // Método responsável por gerar uma senha aleatória para o balcão
  gerarSenha() {
    // Gera um número aleatório entre 1 e 99
    const numero = Math.floor(Math.random() * 99) + 1;

    this.senha = 'R-' + String(numero).padStart(2, '0');
  }

  // Método executado ao clicar no botão de imprimir
  imprimir() {
    // Limpa os produtos e as informações armazenadas no carrinho
    this.carrinhoService.limparCarrinho();
    // Redireciona o usuário para a página "volte-sempre"
    this.router.navigate(['/volte-sempre']);
  }
}
