import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ProductsComponent } from "./products.component";
import { ProductBenefitsComponent } from "./product-benefits/product-benefits.component";
import { ProductBenefitsAzetudesComponent } from "./product-benefits-azetudes/product-benefits-azetudes.component";
import { PATH_PRODUCT } from "&app/@core/utils";

const routes: Routes = [
  {
    path: "",
    component: ProductsComponent,
    children: [
      {
        path: "",
        redirectTo: `${PATH_PRODUCT.brochureware}`,
        pathMatch: "full",
      },
      {
        path: "Brochureware",
        loadChildren: () =>
          import("./brochureware/brochureware.module").then(
            (m) => m.BrochurewareModule,
          ),
      },
      {
        path: "product-benefits",
        component: ProductBenefitsComponent,
      },
      {
        path: "product-benefits-azetudes",
        component: ProductBenefitsAzetudesComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ProductsModulesRoutingModule {}
