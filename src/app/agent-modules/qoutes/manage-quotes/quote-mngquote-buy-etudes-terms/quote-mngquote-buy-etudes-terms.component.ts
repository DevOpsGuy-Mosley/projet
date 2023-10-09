import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-quote-mngquote-buy-etudes-terms',
  templateUrl: './quote-mngquote-buy-etudes-terms.component.html',
  styleUrls: ['./quote-mngquote-buy-etudes-terms.component.scss']
})
export class QuoteMngquoteBuyEtudesTermsComponent implements OnInit {

  data:any;

  constructor(public dialogRef: MatDialogRef<any>) { this.data = [
    { },
    ]; }

  ngOnInit(): void {
  }

  btnClose(){
    this.dialogRef.close(QuoteMngquoteBuyEtudesTermsComponent);  
  }

}
