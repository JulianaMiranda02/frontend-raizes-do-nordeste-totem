import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CarrinhoService } from '../../services/carrinho.service';
import { Produto } from '../../models/produto';
import { MatDialog } from '@angular/material/dialog';
import { ModalCuponsComponent } from '../modal-cupons/modal-cupons.component';

@Component({
  selector: 'app-carrinho',
  templateUrl: './carrinho.component.html',
  styleUrls: ['./carrinho.component.css'],
})
export class CarrinhoComponent implements OnInit {

  tipoRecebimento: string = '';

  codigoCupom: string = '';
  mensagemCupom: string = '';
  cupomAplicado: boolean = false;
  desconto: number = 0;

  produtosCarrinho: Produto[] = [];

  constructor(
    private carrinhoService: CarrinhoService,
    private router: Router,
    public dialog: MatDialog,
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

    const subtotal =  this.carrinhoService.carrinho.reduce(
      (total, produto) => total + produto.preco,
      0
    );

     return Math.max(0, subtotal - this.desconto);
  }

  // Função para limpar todos os produtos
  limparCarrinho(): void {
    this.carrinhoService.limparCarrinho();
    this.atualizarCarrinho();
  }

  aplicarCupom() {

const codigo = this.codigoCupom.trim().toUpperCase();

  if (!codigo) {
    this.mensagemCupom = 'Digite um código de cupom.';
    this.cupomAplicado = false;
    this.desconto = 0;
    return;
  }

  const subtotal = this.carrinhoService.carrinho.reduce(
    (total, produto) => total + produto.preco,
    0
  );

  if (codigo === 'NORDESTE10') {

    this.desconto = subtotal * 0.10;

  } else if (codigo === 'RAIZES15') {

    this.desconto = subtotal * 0.15;

  } else if (codigo === 'BEMVINDO5') {

    this.desconto = 5;

  } else {

    this.mensagemCupom = 'Cupom inválido.';
    this.cupomAplicado = false;
    this.desconto = 0;
    return;

  }

  this.codigoCupom = codigo;
  this.mensagemCupom = 'Cupom aplicado com sucesso!';
  this.cupomAplicado = true;

}
  

//abre uma caixa de modal com cupons disponivel
abrirCupons() {

  const dialogRef = this.dialog.open(ModalCuponsComponent, {
    width: '500px',
    disableClose: false
  });

  dialogRef.afterClosed().subscribe(codigo => {

    if (codigo) {
      this.codigoCupom = codigo;
    }

  });

}

}
