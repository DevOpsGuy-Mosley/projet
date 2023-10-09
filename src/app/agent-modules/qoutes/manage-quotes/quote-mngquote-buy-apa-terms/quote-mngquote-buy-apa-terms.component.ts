import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-quote-mngquote-buy-apa-terms',
  templateUrl: './quote-mngquote-buy-apa-terms.component.html',
  styleUrls: ['./quote-mngquote-buy-apa-terms.component.scss']
})
export class QuoteMngquoteBuyApaTermsComponent implements OnInit {

  data:any;

  constructor(public dialogRef: MatDialogRef<any>) {

    this.data = [
      { },
      ];
   }

  ngOnInit(): void {
  }
  btnClose(){
    this.dialogRef.close(QuoteMngquoteBuyApaTermsComponent);  
  }

}
