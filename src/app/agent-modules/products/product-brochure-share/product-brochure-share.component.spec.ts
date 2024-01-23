import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ProductBrochureShareComponent } from "./product-brochure-share.component";
import { HttpClientModule } from "@angular/common/http";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { CustomMaterialModule } from "&app/custom-material-ui/custom-material-ui.module";
import { MatExpansionModule } from "@angular/material/expansion";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { MatTableModule } from "@angular/material/table";
import { BreadcrumbModule } from "primeng/breadcrumb";
import { ChartModule } from "primeng/chart";
import { DropdownModule } from "primeng/dropdown";
import { TableModule } from "primeng/table";
import { ProductsModulesRoutingModule } from "../poducts-routing.module";

describe("ProductBrochureShareComponent", () => {
  let component: ProductBrochureShareComponent;
  let fixture: ComponentFixture<ProductBrochureShareComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductBrochureShareComponent],
      imports: [
        FormsModule,
        ReactiveFormsModule,
        HttpClientModule,
        CustomMaterialModule,
        ProductsModulesRoutingModule,
        DropdownModule,
        MatExpansionModule,
        TableModule,
        MatTableModule,
        ChartModule,
        MatProgressSpinnerModule,
        BreadcrumbModule,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductBrochureShareComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
