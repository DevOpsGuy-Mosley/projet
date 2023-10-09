import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-quote-mngquote-buy-auto-terms',
  templateUrl: './quote-mngquote-buy-auto-terms.component.html',
  styleUrls: ['./quote-mngquote-buy-auto-terms.component.scss']
})
export class QuoteMngquoteBuyAutoTermsComponent implements OnInit {

  data:any;

  constructor(public dialogRef: MatDialogRef<any>) { this.data = [
    { },
    ]; }

  ngOnInit(): void {
  }

  btnClose(){
    this.dialogRef.close(QuoteMngquoteBuyAutoTermsComponent);  
  }

}
