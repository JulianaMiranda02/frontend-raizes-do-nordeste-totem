import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { InicioComponent } from './paginas/inicio/inicio.component';
import { CardapioComponent } from './paginas/cardapio/cardapio.component';
import { CarrinhoComponent } from './paginas/carrinho/carrinho.component';
import { SenhaBalcaoComponent } from './paginas/senha-balcao/senha-balcao.component';
import { PagamentoComponent } from './paginas/pagamento/pagamento.component';

const routes: Routes = [
  { path: '', redirectTo: 'inicio', pathMatch: 'full' }, //Essa linha define qual tela será aberta automaticamente quando alguém acessar seu Totem pela primeira vez.
  { path: 'inicio', component: InicioComponent },
  { path: 'cardapio', component: CardapioComponent },
  { path: 'carrinho', component: CarrinhoComponent },
  { path: 'pagamento', component: PagamentoComponent },
  { path: 'senha-balcao', component: SenhaBalcaoComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
