import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';

@Component({
  selector: 'app-quote-mngquote-buy-successmsg',
  templateUrl: './quote-mngquote-buy-successmsg.component.html',
  styleUrls: ['./quote-mngquote-buy-successmsg.component.scss']
})
export class QuoteMngquoteBuySuccessmsgComponent implements OnInit {

  policyNum: string = "";
  pdtname:string="";

  constructor(public dialogRef: MatDialogRef<any>, private router: Router) { }

  ngOnInit(): void {
    this.policyNum = sessionStorage.getItem('policynum') || '';
    this.pdtname = sessionStorage.getItem('pdtname')|| '';
    console.log("pdt",this.pdtname);
  }

  onDone() {
    this.dialogRef.close(QuoteMngquoteBuySuccessmsgComponent);
    this.router.navigate(['Quotes/ManageQuotes']);

  }

}
