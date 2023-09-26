import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';

@Component({
  selector: 'app-quote-getquote-protecta-concludepopup',
  templateUrl: './quote-getquote-protecta-concludepopup.component.html',
  styleUrls: ['./quote-getquote-protecta-concludepopup.component.scss']
})
export class QuoteGetquoteProtectaConcludepopupComponent implements OnInit {

  constructor(public dialogRef: MatDialogRef<any>,private router: Router) { }

  ngOnInit(): void {
  }


  onDone() {
    this.dialogRef.close(QuoteGetquoteProtectaConcludepopupComponent);
    this.router.navigate(['Quotes/ManageQuotes']);

  }
}
