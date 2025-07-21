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
import { ProductsModulesRoutingModule } from "./poducts-routing.module";
import { BreadcrumbModule } from "primeng/breadcrumb";
import { ProductBenefitsAzautoComponent } from "./product-benefits-azauto/product-benefits-azauto.component";
import { ProductBenefitsAzetudesComponent } from "./product-benefits-azetudes/product-benefits-azetudes.component";
import { ProductBenefitsAzprotectaComponent } from "./product-benefits-azprotecta/product-benefits-azprotecta.component";
import { ProductBenefitsAzretraiteComponent } from "./product-benefits-azretraite/product-benefits-azretraite.component";
import { ProductBenefitsAzsolidasComponent } from "./product-benefits-azsolidas/product-benefits-azsolidas.component";
import { ProductBenefitsComponent } from "./product-benefits/product-benefits.component";
import { ProductBrochureShareComponent } from "./product-brochure-share/product-brochure-share.component";
import { ProductBrochureComponent } from "./product-brochure/product-brochure.component";
import { ProductsComponent } from "./products.component";
import { TranslationService } from "&app/@core/utils";
import { MAT_DATE_LOCALE } from "@angular/material/core";
import { ProductBenefitsApaComponent } from "./product-benefits-apa/product-benefits-apa.component";
import { ProductBenefitsVoyageComponent } from "./product-benefits-voyage/product-benefits-voyage.component";
import { MatTableModule } from "@angular/material/table";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { MatButtonModule } from "@angular/material/button";

@NgModule({
  declarations: [
    ProductsComponent,
    ProductBrochureComponent,
    ProductBenefitsComponent,
    ProductBenefitsAzetudesComponent,
    ProductBenefitsAzsolidasComponent,
    ProductBenefitsAzretraiteComponent,
    ProductBrochureShareComponent,
    ProductBenefitsAzprotectaComponent,
    ProductBenefitsAzautoComponent,
    ProductBenefitsApaComponent,
    ProductBenefitsVoyageComponent,
  ],

  imports: [
    CommonModule,
    CustomMaterialModule,
    ProductsModulesRoutingModule,
    DropdownModule,
    MatExpansionModule,
    TableModule,
    MatTableModule,
    FormsModule,
    // MatChipsModule,
    MatButtonModule,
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
  providers: [
    CurrencyPipe,
    TranslationService,
    { provide: MAT_DATE_LOCALE, useValue: "fr" },
  ],
})
export class ProductsModule {}
