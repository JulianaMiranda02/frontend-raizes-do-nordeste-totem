// Importa funcionalidades básicas do Angular
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

// Importa as rotas e o componente principal
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

// Importa os componentes das páginas do sistema
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { InicioComponent } from './paginas/inicio/inicio.component';
import { CardapioComponent } from './paginas/cardapio/cardapio.component';
import { CarrinhoComponent } from './paginas/carrinho/carrinho.component';
import { PagamentoComponent } from './paginas/pagamento/pagamento.component';
import { SenhaBalcaoComponent } from './paginas/senha-balcao/senha-balcao.component';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { HttpClientModule } from '@angular/common/http';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatRadioModule } from '@angular/material/radio';
import { FormsModule } from '@angular/forms';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDialogModule } from '@angular/material/dialog';
import { VolteSempreComponent } from './paginas/volte-sempre/volte-sempre.component';

@NgModule({
  // Declara todos os componentes utilizados neste módulo
  declarations: [
    AppComponent,
    InicioComponent,
    CardapioComponent,
    CarrinhoComponent,
    PagamentoComponent,
    SenhaBalcaoComponent,
    VolteSempreComponent,
  
  ],

  // Importa os módulos e funcionalidades que serão utilizados
  // pelos componentes da aplicação
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatIconModule,
    MatButtonModule,
    MatCardModule,
    HttpClientModule,
    MatSnackBarModule,
    MatRadioModule,
    FormsModule,
    MatDividerModule,
    MatFormFieldModule,
    MatInputModule,
    MatDialogModule
  ],
  providers: [],
  bootstrap: [AppComponent],
})

// Exporta o módulo principal para que o Angular possa utilizá-lo
export class AppModule {}
