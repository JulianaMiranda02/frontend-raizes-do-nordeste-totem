// Importação dos módulos e serviços utilizados pelo componente
import { Component, OnInit } from '@angular/core';
import { Produto } from 'src/app/models/produto';
import { CarrinhoService } from 'src/app/services/carrinho.service';
import { ProdutosService } from 'src/app/services/produtos.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';

// Configurações do componente de cardápio
@Component({
  selector: 'app-cardapio',
  templateUrl: './cardapio.component.html',
  styleUrls: ['./cardapio.component.css'],
})

// Classe responsável pelas funcionalidades da tela de cardápio
export class CardapioComponent implements OnInit {
  // Listas utilizadas para armazenar todos os produtos e os produtos filtrados
  produtos: Produto[] = [];
  produtos_filtro: Produto[] = [];

  // Variáveis de controle da tela
  categoriaSelecionada = '';
  carregando = true;
  erro = '';

  // Injeção dos serviços necessários para o funcionamento do componente
  constructor(
    private produtosService: ProdutosService,
    public carrinhoService: CarrinhoService,
    private snackBar: MatSnackBar,
    private router: Router,
  ) {}

  // Método executado automaticamente quando o componente é inicializado
  ngOnInit(): void {
    // Busca os produtos através do serviço que consome a API
    this.produtosService.listarProdutos().subscribe({
      next: (dados) => {
        this.produtos = dados;
        this.produtos_filtro = dados;
        this.carregando = false;
      },

      // Executado caso ocorra algum erro ao buscar os produtos
      error: (erro) => {
        console.error('Erro ao buscar produtos', erro);
        this.erro = 'Não foi possível carregar os produtos.';
        this.carregando = false;
      },
    });
  }

  // Filtra os produtos de acordo com a categoria selecionada
  clicouBotaoCategoria(categoria: string) {
    // Se clicar novamente na mesma categoria, exibe todos os produtos
    if (this.categoriaSelecionada === categoria) {
      this.categoriaSelecionada = '';
      this.produtos_filtro = this.produtos;
      return;
    } else {
      this.categoriaSelecionada = categoria;
    }

    // Retorna somente os produtos que pertencem à categoria selecionada
    this.produtos_filtro = this.produtos.filter(function (produto) {
      return produto.categoria === categoria;
    });
  }

  // Adiciona o produto selecionado ao carrinho
  clicouBotaoAdicionar(
    id: number,
    categoria: string,
    link_imagem: string,
    nome: string,
    preco: number,
  ) {
    // Armazena as informações do produto e inicia sua quantidade em 1
    this.carrinhoService.carrinho.push({
      id: id,
      nome: nome,
      preco: preco,
      categoria: categoria,
      link_imagem: link_imagem,
      quantidade: 1,
    });

    // Mostra a mensagem de produto adicionado ao carrinho para o usuário
    this.snackBar.open('Produto adicionado ao carrinho!', 'Fechar', {
      duration: 2000,
      horizontalPosition: 'center',
      verticalPosition: 'bottom',
      panelClass: ['mensagem-sucesso'],
    });

    // Exibe no console os produtos armazenados no carrinho
    console.log('Produtos no carrinho:', this.carrinhoService.carrinho);
  }

  // Remove uma unidade do produto selecionado do carrinho
  clicouBotaoRemover(id: number) {
    // Localiza a posição do produto no carrinho pelo seu identificador
    const indice = this.carrinhoService.carrinho.findIndex(
      (produto) => produto.id === id,
    );
    // Remove o produto caso ele seja encontrado
    if (indice !== -1) {
      this.carrinhoService.carrinho.splice(indice, 1);
    }
  }

  // Consulta e retorna a quantidade de unidades de um produto no carrinho
  mostrarQuantidadeProduto(id: number) {
    const quantidade = this.carrinhoService.carrinho.filter(
      (produto) => produto.id === id,
    ).length;

    return quantidade;
  }
  // Navega para a tela do carrinho de compras
  irParaCarrinho() {
    this.router.navigate(['/carrinho']);
  }

  // Ao clicar no botão cancelar volta para tela inicial e limpa o carrinho
  cancelar() {
    this.carrinhoService.limparCarrinho();
    this.router.navigate(['/inicio']);
  }

  //Ao clicar no botão de seta, rola a página suavemente até o final
  irParaFinal() {
    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: 'smooth',
    });
  }
}
