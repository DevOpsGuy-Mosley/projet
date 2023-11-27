import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-product-brochure-view-azsolidas-popupone',
  templateUrl: './product-brochure-view-azsolidas-popupone.component.html',
  styleUrls: ['./product-brochure-view-azsolidas-popupone.component.scss']
})
export class ProductBrochureViewAzsolidasPopuponeComponent implements OnInit {

  constructor(private dialog:MatDialogRef<any>) { }

  ngOnInit(): void {
  }
  onClose(){
    this.dialog.close(ProductBrochureViewAzsolidasPopuponeComponent)
  }
}


