import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { BrochurewareComponent } from "./brochureware.component";
import { ProductBrochureComponent } from "../product-brochure/product-brochure.component";
import { ProductBrochureViewAzetudesComponent } from "./product-brochure-view-azetudes/product-brochure-view-azetudes.component";
import { ProductBrochureViewAzapaComponent } from "./product-brochure-view-azapa/product-brochure-view-azapa.component";
import { ProductBrochureViewAzautoComponent } from "./product-brochure-view-azauto/product-brochure-view-azauto.component";
import { ProductBrochureViewAzprotectaComponent } from "./product-brochure-view-azprotecta/product-brochure-view-azprotecta.component";
import { ProductBrochureViewAzretraiteComponent } from "./product-brochure-view-azretraite/product-brochure-view-azretraite.component";
import { ProductBrochureViewAzsolidasComponent } from "./product-brochure-view-azsolidas/product-brochure-view-azsolidas.component";
import { ProductBrochureViewVoyageComponent } from "./product-brochure-view-voyage/product-brochure-view-voyage.component";
import { ProductBrochureViewMrhComponent } from "./product-brochure-view-mrh/product-brochure-view-mrh.component";
import { ProductBrochureViewMoloMoloComponent } from "./product-brochure-view-molo-molo/product-brochure-view-molo-molo.component";
import { ProductsBrochureViewPackObsequeComponent } from "./products-brochure-view-pack-obseque/products-brochure-view-pack-obseque.component";

export const routes: Routes = [
  {
    path: "",
    component: BrochurewareComponent,
    children: [
      { path: "", component: ProductBrochureComponent, pathMatch: "full" },
      {
        path: "product-brochure-view-azetudes",
        component: ProductBrochureViewAzetudesComponent,
      },
      {
        path: "product-brochure-view-azsolidas",
        component: ProductBrochureViewAzsolidasComponent,
      },
      {
        path: "product-brochure-view-azretraite",
        component: ProductBrochureViewAzretraiteComponent,
      },
      {
        path: "product-brochure-view-azapa",
        component: ProductBrochureViewAzapaComponent,
      },
      {
        path: "product-brochure-view-azprotecta",
        component: ProductBrochureViewAzprotectaComponent,
      },
      {
        path: "product-brochure-view-azauto",
        component: ProductBrochureViewAzautoComponent,
      },
      {
        path: "product-brochure-view-voyage",
        component: ProductBrochureViewVoyageComponent,
      },
      {
        path: "product-brochure-view-mrh",
        component: ProductBrochureViewMrhComponent,
      },
      {
        path: "product-brochure-view-molo-molo",
        component: ProductBrochureViewMoloMoloComponent,
      },
      {
        path: "products-brochure-view-pack-obseque",
        component: ProductsBrochureViewPackObsequeComponent,
      },
      {
        path: "quote-getquote-molo-molo",
        loadChildren: () =>
          import("../../quotes/get-quotes/molo-molo/molo-molo.module").then(
            (m) => m.MoloMoloModule,
          ),
      },
      {
        path: "quote-getquote-pack-obseque",
        loadChildren: () =>
          import(
            "../../quotes/get-quotes/pack-obseque/pack-obseque.module"
          ).then((m) => m.PackObsequeModule),
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BrochurewareModulesRoutingModule {}
