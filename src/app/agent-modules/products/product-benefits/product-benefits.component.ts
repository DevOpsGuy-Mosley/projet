import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';




@Component({
  selector: 'app-product-benefits',
  templateUrl: './product-benefits.component.html',
  styleUrls: ['./product-benefits.component.scss']
})
export class ProductBenefitsComponent implements OnInit {

  azassuretudes:boolean=false;
  selected = '';
  hideRequired: boolean = true;

  fgBenefits = this.formBuilder.group({
    ddnPdtSelection: new FormControl(''),
    
  });
 
  constructor(private formBuilder: FormBuilder) {
    
   }

  ngOnInit(): void {

  

  }

  // (valueChange)="onproducttypechange(producttype.value)" 
  // onproducttypechange(producttype: any) {

  //   if (producttype == "AZ Assur Etudes") {
  //   this.azassuretudes=false;
  //   } 
  //   }

  
  
}
