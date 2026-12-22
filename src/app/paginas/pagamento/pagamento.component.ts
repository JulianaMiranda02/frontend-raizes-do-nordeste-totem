import { Component, OnInit, OnDestroy  } from '@angular/core';
import { Router } from '@angular/router';
import { CarrinhoService } from 'src/app/services/carrinho.service';

@Component({
  selector: 'app-pagamento',
  templateUrl: './pagamento.component.html',
  styleUrls: ['./pagamento.component.css'],
})
export class PagamentoComponent implements OnInit, OnDestroy {
  constructor(
    private router: Router,
    public carrinhoService: CarrinhoService,
  ) {}

  formaPagamento: string = 'pix';

  tempoRestante: number = 15;
  intervalo: any;

  ngOnInit() {
    this.iniciarContagem();
  }

  selecionarPagamento(forma: string) {
    this.formaPagamento = forma;

    clearInterval(this.intervalo);

    if (forma === 'pix') {
      this.tempoRestante = 15;
      this.iniciarContagem();
    }
  }

  iniciarContagem() {
    this.intervalo = setInterval(() => {
      this.tempoRestante--;

      if (this.tempoRestante <= 0) {
        clearInterval(this.intervalo);
        this.router.navigate(['/senha-balcao']);
      }
    }, 1000);
  }

  cancelar() {
    clearInterval(this.intervalo);
    this.router.navigate(['/inicio']);
  }

   ngOnDestroy() {
    clearInterval(this.intervalo);
  }
}
