import { Component, OnInit } from '@angular/core';
import { FormBuilder,FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-quote-mngquote-share',
  templateUrl: './quote-mngquote-share.component.html',
  styleUrls: ['./quote-mngquote-share.component.scss']
})
export class QuoteMngquoteShareComponent implements OnInit {
  hide:'';
  product:string;
  shareitem:string;
  
  myFormProduct = new FormGroup({
    emailFormControl: new FormControl('', [Validators.required,Validators.email,],),
   
  });

  constructor(private formBuilder: FormBuilder,public dialogRef: MatDialogRef<any>,) { }

  ngOnInit(): void {

  }

  OnCancel(){
    this.dialogRef.close(QuoteMngquoteShareComponent);
  }

}
