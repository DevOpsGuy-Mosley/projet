import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-quote-mngquote-buy-protecta-terms',
  templateUrl: './quote-mngquote-buy-protecta-terms.component.html',
  styleUrls: ['./quote-mngquote-buy-protecta-terms.component.scss']
})
export class QuoteMngquoteBuyProtectaTermsComponent implements OnInit {
  data:any;

  constructor(public dialogRef: MatDialogRef<any>) { this.data = [
    { },
    ]; }


  ngOnInit(): void {
  }
  btnClose(){
    this.dialogRef.close(QuoteMngquoteBuyProtectaTermsComponent);  
  }


}
