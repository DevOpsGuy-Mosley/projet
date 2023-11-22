import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-standart-dialog',
  templateUrl: './standart-dialog.component.html',
  styleUrls: ['./standart-dialog.component.scss']
})
export class StandartDialogComponent implements OnInit {

  constructor(public dialogRef: MatDialogRef<any>,  @Inject(MAT_DIALOG_DATA) public data: {name: string}) { }

  ngOnInit(){}

  onClose(){
    this.dialogRef.close(StandartDialogComponent);
  }
}
