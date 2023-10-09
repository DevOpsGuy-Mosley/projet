import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-quote-mngquote-buy-auto-correctinfo',
  templateUrl: './quote-mngquote-buy-auto-correctinfo.component.html',
  styleUrls: ['./quote-mngquote-buy-auto-correctinfo.component.scss']
})
export class QuoteMngquoteBuyAutoCorrectinfoComponent implements OnInit {

  constructor(public dialogRef: MatDialogRef<any>) { }

  ngOnInit(): void {
  }

  btnClose(){
    this.dialogRef.close(QuoteMngquoteBuyAutoCorrectinfoComponent);  
  }

}
