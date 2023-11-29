import { Component } from "@angular/core";
import { FormBuilder, FormControl } from "@angular/forms";

@Component({
  selector: "app-product-benefits",
  templateUrl: "./product-benefits.component.html",
  styleUrls: ["./product-benefits.component.scss"],
})
export class ProductBenefitsComponent {
  azassuretudes = false;
  selected = "";
  hideRequired = true;

  fgBenefits = this.formBuilder.group({
    ddnPdtSelection: new FormControl(""),
  });

  constructor(private formBuilder: FormBuilder) {}
}
