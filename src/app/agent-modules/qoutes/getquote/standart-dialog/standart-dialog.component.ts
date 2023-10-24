import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-standart-dialog',
  templateUrl: './standart-dialog.component.html',
  styleUrls: ['./standart-dialog.component.scss']
})
export class StandartDialogComponent implements OnInit {

  constructor(public dialogRef: MatDialogRef<any>) { }

  ngOnInit(){}

  onClose(){
    this.dialogRef.close(StandartDialogComponent);
  }
}
