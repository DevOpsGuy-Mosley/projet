import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { QoutesRoutingModule } from './qoutes-routing.module';

import { QuoteGetquoteProtectaConcludepopupComponent } from './getquote/quote-getquote-protecta-concludepopup/quote-getquote-protecta-concludepopup.component';
import { HttpLoaderFactory, TranslationService } from '&app/@core/utils';
import { CustomMaterialModule } from '&app/custom-material-ui/custom-material-ui.module';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { RouterModule } from '@angular/router';
import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { TableModule } from 'primeng/table';
import { QoutesComponent } from './qoutes.component';
import { QuoteGetquoteSuccesspopupComponent } from './getquote/quote-getquote-successpopup/quote-getquote-successpopup.component';
import { CustomerShareService } from '&app/@shares';

@NgModule({
  declarations: [
    QoutesComponent,
    QuoteGetquoteProtectaConcludepopupComponent,
    QuoteGetquoteSuccesspopupComponent,
  
  ],

  imports: [
    CommonModule,
    QoutesRoutingModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    CustomMaterialModule,
    TableModule,
    MatTableModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient],
      },
    }),
  ],
  providers: [TranslationService,],
})
export class QoutesModule {}
