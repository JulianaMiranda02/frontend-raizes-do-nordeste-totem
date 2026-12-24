// Importa os recursos necessários para configurar as rotas
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Importa os componentes que serão acessados pelas rotas
import { InicioComponent } from './paginas/inicio/inicio.component';
import { CardapioComponent } from './paginas/cardapio/cardapio.component';
import { CarrinhoComponent } from './paginas/carrinho/carrinho.component';
import { SenhaBalcaoComponent } from './paginas/senha-balcao/senha-balcao.component';
import { PagamentoComponent } from './paginas/pagamento/pagamento.component';
import { VolteSempreComponent } from './paginas/volte-sempre/volte-sempre.component';

// Define os caminhos de navegação entre as telas do sistema
const routes: Routes = [
  { path: '', redirectTo: 'inicio', pathMatch: 'full' }, // Redireciona para a tela inicial ao acessar o sistema
  { path: 'inicio', component: InicioComponent },
  { path: 'cardapio', component: CardapioComponent },
  { path: 'carrinho', component: CarrinhoComponent },
  { path: 'pagamento', component: PagamentoComponent },
  { path: 'senha-balcao', component: SenhaBalcaoComponent },
  { path: 'volte-sempre', component: VolteSempreComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
