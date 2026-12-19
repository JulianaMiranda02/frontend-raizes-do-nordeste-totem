import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { InicioComponent } from './paginas/inicio/inicio.component';
import { CardapioComponent } from './paginas/cardapio/cardapio.component';
import { CarrinhoComponent } from './paginas/carrinho/carrinho.component';
import { PagamentoComponent } from './paginas/pagamento/pagamento.component';
import { SenhaBalcaoComponent } from './paginas/senha-balcao/senha-balcao.component';

@NgModule({
  declarations: [
    AppComponent,
    InicioComponent,
    CardapioComponent,
    CarrinhoComponent,
    PagamentoComponent,
    SenhaBalcaoComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
