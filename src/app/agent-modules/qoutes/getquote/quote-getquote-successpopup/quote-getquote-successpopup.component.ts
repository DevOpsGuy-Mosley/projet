import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';

@Component({
  selector: 'app-quote-getquote-successpopup',
  templateUrl: './quote-getquote-successpopup.component.html',
  styleUrls: ['./quote-getquote-successpopup.component.scss']
})
export class QuoteGetquoteSuccesspopupComponent implements OnInit {

  constructor(private router:Router,public dialogRef: MatDialogRef<any>) { }

  ngOnInit(): void {
  } 
  onDone(){
    this.router.navigate(['Quotes/ManageQuotes']);
    this.dialogRef.close(QuoteGetquoteSuccesspopupComponent);
  }

}
