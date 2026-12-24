// Importação dos módulos, serviços e componentes utilizados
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
  // Armazena a opção de consumo escolhida pelo usuário
  tipoRecebimento: string = '';

  // Variáveis utilizadas para controlar a aplicação de cupons de desconto
  codigoCupom: string = '';
  mensagemCupom: string = '';
  desconto: number = 0;
  cupomAplicado: string = '';
  cupomValido: boolean = false;

  // Lista de produtos exibidos no carrinho, sem repetir identificadores
  produtosCarrinho: Produto[] = [];

  // Injeção dos serviços utilizados pelo componente
  constructor(
    private carrinhoService: CarrinhoService,
    private router: Router,
    public dialog: MatDialog,
    private snackBar: MatSnackBar,
  ) {}

  ngOnInit(): void {
    // Busca os produtos adicionados ao carrinho
    this.atualizarCarrinho();
  }

  // Atualiza a lista de produtos, evitando a repetição dos mesmos IDs
  atualizarCarrinho(): void {
    this.produtosCarrinho = this.carrinhoService.carrinho.filter(
      (produto, indice, lista) =>
        lista.findIndex((item) => item.id === produto.id) === indice,
    );
  }

  // Consulta a quantidade de unidades de um produto no carrinho
  mostrarQuantidadeProduto(id: number): number {
    return this.carrinhoService.carrinho.filter((produto) => produto.id === id)
      .length;
  }

  // Adiciona mais uma unidade do produto selecionado ao carrinho
  clicouBotaoAdicionar(
    id: number,
    categoria: string,
    link_imagem: string,
    nome: string,
    preco: number,
  ): void {
    // Armazena as informações do produto com quantidade inicial de uma unidade
    this.carrinhoService.carrinho.push({
      id: id,
      nome: nome,
      preco: preco,
      categoria: categoria,
      link_imagem: link_imagem,
      quantidade: 1,
    });

    // Atualiza a lista exibida de produtos
    this.atualizarCarrinho();
  }

  // Remove uma unidade do produto selecionado do carrinho
  clicouBotaoRemover(id: number): void {
    const indice = this.carrinhoService.carrinho.findIndex(
      (produto) => produto.id === id,
    );

    // Remove o produto caso ele seja encontrado
    if (indice !== -1) {
      this.carrinhoService.carrinho.splice(indice, 1);
    }

    // Atualiza a lista exibida
    this.atualizarCarrinho();
  }

  // Calcula a quantidade total de unidades adicionadas ao carrinho
  calcularQuantidadeTotal(): number {
    return this.carrinhoService.carrinho.length;
  }

  // Calcula o valor total da compra descontando o cupom aplicado
  calcularTotal(): number {
    return Math.max(0, this.carrinhoService.subtotal - this.desconto);
  }

  // Limpa os produtos e reinicia as informações dos cupons
  limparCarrinho(): void {
    this.carrinhoService.limparCarrinho();
    this.desconto = 0;
    this.codigoCupom = '';
    this.mensagemCupom = '';
    this.cupomAplicado = '';
    this.cupomValido = false;

    // Atualiza a lista após a limpeza do carrinho
    this.atualizarCarrinho();
  }

  // Valida o código informado e aplica o desconto correspondente
  aplicarCupom() {
    const codigo = this.codigoCupom.trim().toUpperCase();

    // Verifica se o usuário deixou o campo vazio
    if (codigo === '') {
      this.mensagemCupom = 'Digite um código de cupom.';
      this.cupomValido = false;
      return;
    }

    // Impede que o mesmo cupom seja aplicado novamente
    if (codigo === this.cupomAplicado) {
      this.mensagemCupom = 'Esse cupom já está aplicado!';
      this.cupomValido = true;
      return;
    }

    // Verifica o cupom RAIZES10 e aplica 10% de desconto sobre o subtotal
    if (codigo === 'RAIZES10') {
      this.desconto = this.carrinhoService.subtotal * 0.1;
      this.cupomAplicado = codigo;
      this.cupomValido = true;
      this.mensagemCupom = 'Cupom aplicado! Você ganhou 10% de desconto.';

      // Verifica o cupom NORDESTE5 e aplica R$ 5,00 de desconto
    } else if (codigo === 'NORDESTE5') {
      this.desconto = Math.min(5, this.carrinhoService.subtotal);
      this.cupomAplicado = codigo;
      this.cupomValido = true;
      this.mensagemCupom = 'Cupom aplicado! Você ganhou R$ 5,00 de desconto.';

      // Exibe uma mensagem caso o cupom informado seja inválido
    } else {
      this.mensagemCupom = 'Cupom inválido! Digite novamente um código válido.';
      this.cupomValido = false;
      return;
    }

    // Limpa o campo de digitação após a aplicação de um cupom válido
    this.codigoCupom = '';
  }

  // Retorna para a tela de cardápio
  irParaCardapio() {
    this.router.navigate(['/cardapio']);
  }

  // Valida a opção de consumo e direciona o usuário para o pagamento
  pagar() {
    // Exibe uma mensagem solicitando a escolha do tipo de consumo
    if (!this.tipoRecebimento) {
      this.snackBar.open('Escolha como deseja consumir seu pedido!', 'Fechar', {
        duration: 3000,
        horizontalPosition: 'center',
        verticalPosition: 'bottom',
      });

      return;
    }
    // Armazena a opção de consumo escolhida no serviço do carrinho
    this.carrinhoService.tipoConsumo =
      this.tipoRecebimento === 'comer' ? 'Comer aqui' : 'Para viagem';

    // Navega para a tela de pagamento
    this.router.navigate(['/pagamento']);
  }
}
