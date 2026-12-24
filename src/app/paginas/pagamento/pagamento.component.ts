// Importação dos módulos e serviços utilizados pelo componente
import { Component, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { CarrinhoService } from 'src/app/services/carrinho.service';

@Component({
  selector: 'app-pagamento',
  templateUrl: './pagamento.component.html',
  styleUrls: ['./pagamento.component.css'],
})

// Classe responsável pelas funcionalidades da tela de pagamento
export class PagamentoComponent implements OnDestroy {
  // Injeção dos serviços necessários para o componente
  constructor(
    private router: Router,
    public carrinhoService: CarrinhoService,
  ) {}

  // Armazena a forma de pagamento selecionada pelo usuário
  formaPagamento: string = '';

  // Define o tempo inicial do contador em segundos
  tempoRestante: number = 15;
  intervalo: any; // Armazena o intervalo responsável pela contagem regressiva

  // Seleciona a forma de pagamento e inicia a contagem regressiva
  selecionarPagamento(forma: string) {
    this.formaPagamento = forma;

    // Interrompe uma contagem anterior, caso exista
    clearInterval(this.intervalo);

    // Reinicia o contador em 15 segundos
    this.tempoRestante = 15;

    // Inicia uma nova contagem regressiva
    this.iniciarContagem();
  }

  // Controla a contagem regressiva para finalizar o pagamento
  iniciarContagem() {
    // Executa a contagem a cada segundo
    this.intervalo = setInterval(() => {
      this.tempoRestante--;

      // Quando o tempo chega a zero, encerra a contagem
      if (this.tempoRestante <= 0) {
        clearInterval(this.intervalo);

        // Direciona o usuário para a tela de senha do balcão
        this.router.navigate(['/senha-balcao']);
      }
    }, 1000);
  }

  // Cancela o pagamento e retorna para a tela inicial
  cancelar() {
    // Limpa todos os itens do carrinho
    this.carrinhoService.limparCarrinho();

    // Interrompe a contagem regressiva
    clearInterval(this.intervalo);

    // Retorna para a tela inicial
    this.router.navigate(['/inicio']);
  }

  // Método executado quando o componente é destruído
  ngOnDestroy() {
    // Interrompe o intervalo para evitar que a contagem continue em segundo plano
    clearInterval(this.intervalo);
  }
}
