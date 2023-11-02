import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { QuoteMngquoteComponent } from './manage-quotes/quote-mngquote/quote-mngquote.component';
import { QoutesComponent } from './qoutes.component';


const routes: Routes = [
  {
    path: '',
    component: QoutesComponent,

    children: [
      {
        path: '', redirectTo: "/Quotes/GetQuote", pathMatch: "full"
      },
      { path: 'GetQuote', loadChildren: () => import('./getquote/getquote.module').then(m => m.GetquoteModule) },
      {
        path: 'ManageQuotes',
        loadChildren: () => import('./manage-quotes/manage-quotes.module').then(m => m.ManageQuotesModule)
      },
      {
        path: '**', redirectTo: "/Quotes/GetQuote", pathMatch: "full"
      },
    ]
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class QoutesRoutingModule { }
