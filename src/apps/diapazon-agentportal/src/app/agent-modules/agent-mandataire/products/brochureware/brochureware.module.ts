import { NgModule } from "@angular/core";
import { CommonModule, CurrencyPipe } from "@angular/common";
import { ChartModule } from "primeng/chart";
import { DropdownModule } from "primeng/dropdown";
import { MatExpansionModule } from "@angular/material/expansion";
import { TableModule } from "primeng/table";
import { TranslateLoader, TranslateModule } from "@ngx-translate/core";
import { HttpClient, HttpClientModule } from "@angular/common/http";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { CustomMaterialModule } from "&app/@shares/modules/custom-material-ui.module";
import { HttpLoaderFactory } from "&app/app.module";
import { BreadcrumbModule } from "primeng/breadcrumb";
import { TranslationService } from "&app/@core/utils";
import { BrochurewareModulesRoutingModule } from "./brochureware-routing.module";
import { BrochurewareComponent } from "./brochureware.component";
import { ProductBrochureViewAzapaComponent } from "./product-brochure-view-azapa/product-brochure-view-azapa.component";
import { ProductBrochureViewAzautoComponent } from "./product-brochure-view-azauto/product-brochure-view-azauto.component";
import { ProductBrochureViewAzetudesComponent } from "./product-brochure-view-azetudes/product-brochure-view-azetudes.component";
import { ProductBrochureViewAzprotectaComponent } from "./product-brochure-view-azprotecta/product-brochure-view-azprotecta.component";
import { ProductBrochureViewAzretraiteComponent } from "./product-brochure-view-azretraite/product-brochure-view-azretraite.component";
import { ProductBrochureViewAzsolidasPopuponeComponent } from "./product-brochure-view-azsolidas-popupone/product-brochure-view-azsolidas-popupone.component";
import { ProductBrochureViewAzsolidasComponent } from "./product-brochure-view-azsolidas/product-brochure-view-azsolidas.component";
import { ProductBrochureViewVoyageComponent } from "./product-brochure-view-voyage/product-brochure-view-voyage.component";
import { MatTableModule } from "@angular/material/table";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { ProductBrochureViewMrhComponent } from "./product-brochure-view-mrh/product-brochure-view-mrh.component";
import { ProductBrochureViewMoloMoloComponent } from "./product-brochure-view-molo-molo/product-brochure-view-molo-molo.component";
import { MatTooltipModule } from "@angular/material/tooltip";

@NgModule({
  declarations: [
    BrochurewareComponent,
    ProductBrochureViewAzetudesComponent,
    ProductBrochureViewAzsolidasComponent,
    ProductBrochureViewAzretraiteComponent,
    ProductBrochureViewAzapaComponent,
    ProductBrochureViewAzprotectaComponent,
    ProductBrochureViewAzautoComponent,
    ProductBrochureViewAzsolidasPopuponeComponent,
    ProductBrochureViewVoyageComponent,
    ProductBrochureViewMrhComponent,
    ProductBrochureViewMoloMoloComponent,
  ],

  imports: [
    CommonModule,
    CustomMaterialModule,
    BrochurewareModulesRoutingModule,
    DropdownModule,
    MatExpansionModule,
    TableModule,
    MatTableModule,
    FormsModule,
    MatTooltipModule,
    ReactiveFormsModule,
    HttpClientModule,
    ChartModule,
    MatProgressSpinnerModule,
    BreadcrumbModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient],
      },
    }),
  ],
  providers: [CurrencyPipe, TranslationService],
})
export class BrochurewareModule {}
