import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CarrinhoService } from '../../services/carrinho.service';
import { Produto } from '../../models/produto';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-carrinho',
  templateUrl: './carrinho.component.html',
  styleUrls: ['./carrinho.component.css'],
})
export class CarrinhoComponent implements OnInit {
  tipoRecebimento: string = '';

  codigoCupom: string = '';
  mensagemCupom: string = '';
  desconto: number = 0;
  cupomAplicado: string = '';
  cupomValido: boolean = false;

  produtosCarrinho: Produto[] = [];

  constructor(
    private carrinhoService: CarrinhoService,
    private router: Router,
    public dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    // Busca os produtos adicionados ao carrinho
    this.atualizarCarrinho();
  }

  // Atualiza a lista de produtos sem repetir os mesmos IDs
  atualizarCarrinho(): void {
    this.produtosCarrinho = this.carrinhoService.carrinho.filter(
      (produto, indice, lista) =>
        lista.findIndex((item) => item.id === produto.id) === indice,
    );
  }

  // Conta quantas vezes o produto foi adicionado ao carrinho
  mostrarQuantidadeProduto(id: number): number {
    return this.carrinhoService.carrinho.filter((produto) => produto.id === id)
      .length;
  }

  // Adiciona mais uma unidade do produto ao carrinho
  clicouBotaoAdicionar(
    id: number,
    categoria: string,
    link_imagem: string,
    nome: string,
    preco: number,
  ): void {
    this.carrinhoService.carrinho.push({
      id: id,
      nome: nome,
      preco: preco,
      categoria: categoria,
      link_imagem: link_imagem,
      quantidade: 1,
    });

    // Atualiza a lista exibida
    this.atualizarCarrinho();
  }

  // Remove uma unidade do produto do carrinho
  clicouBotaoRemover(id: number): void {
    const indice = this.carrinhoService.carrinho.findIndex(
      (produto) => produto.id === id,
    );

    if (indice !== -1) {
      this.carrinhoService.carrinho.splice(indice, 1);
    }

    // Atualiza a lista exibida
    this.atualizarCarrinho();
  }

  // Soma a quantidade total de produtos no carrinho
  calcularQuantidadeTotal(): number {
    return this.carrinhoService.carrinho.length;
  }

  // Calcula o valor total dos produtos no carrinho e aplica desconto
  calcularTotal(): number {
    return Math.max(0, this.carrinhoService.subtotal - this.desconto);
  }

  // Função para limpar todos os produtos
  limparCarrinho(): void {
    this.carrinhoService.limparCarrinho();
    this.desconto = 0;
    this.codigoCupom = '';
    this.mensagemCupom = '';
    this.cupomAplicado = '';
    this.cupomValido = false;

    this.atualizarCarrinho();
  }

  // Aplicar cupom de desconto
  aplicarCupom() {
    const codigo = this.codigoCupom.trim().toUpperCase();

    // Verifica se o usuário deixou o campo vazio
    if (codigo === '') {
      this.mensagemCupom = 'Digite um código de cupom.';
      this.cupomValido = false;
      return;
    }

    // Verifica se o cupom digitado já está aplicado
    if (codigo === this.cupomAplicado) {
      this.mensagemCupom = 'Esse cupom já está aplicado!';
      this.cupomValido = true;
      return;
    }

    // Verifica se o código digitado é RAIZES10
    // Aplica 10% de desconto sobre o subtotal da compra
    if (codigo === 'RAIZES10') {
      this.desconto = this.carrinhoService.subtotal * 0.1;
      this.cupomAplicado = codigo;
      this.cupomValido = true;
      this.mensagemCupom = 'Cupom aplicado! Você ganhou 10% de desconto.';

      // Verifica se o código digitado é NORDESTE5
      // Aplica R$ 5,00 de desconto na compra
    } else if (codigo === 'NORDESTE5') {
      this.desconto = Math.min(5, this.carrinhoService.subtotal);
      this.cupomAplicado = codigo;
      this.cupomValido = true;
      this.mensagemCupom = 'Cupom aplicado! Você ganhou R$ 5,00 de desconto.';

      // Caso o código não corresponda a nenhum cupom disponível
    } else {
      this.mensagemCupom = 'Cupom inválido! Digite novamente um código válido.';
      this.cupomValido = false;
      return;
    }

    // Limpa o campo depois que um cupom válido é aplicado
    this.codigoCupom = '';
  }

  // Volta para o cardápio
  irParaCardapio() {
    this.router.navigate(['/cardapio']);
  }

  pagar() {
    // Exibe uma mensagem caso não tenha escolhido
    if (!this.tipoRecebimento) {
    this.snackBar.open(
      'Escolha como deseja consumir seu pedido!',
      'Fechar',
      {
        duration: 3000,
        horizontalPosition: 'center',
        verticalPosition: 'bottom'
      }
    );

    return;
  }

    this.carrinhoService.tipoConsumo =
      this.tipoRecebimento === 'comer' ? 'Comer aqui' : 'Para viagem';

    this.router.navigate(['/pagamento']);
  }
}
