import { QuoteBuyServiceService } from '&app/agent-modules/services/quote-buy-service.service';
import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';


@Component({
  selector: 'app-quote-mngquote-lifeconcludepopup',
  templateUrl: './quote-mngquote-lifeconcludepopup.component.html',
  styleUrls: ['./quote-mngquote-lifeconcludepopup.component.scss']
})
export class QuoteMngquoteLifeconcludepopupComponent implements OnInit {

  cancerdisease:string;
  heartdisease:string;
  constructor(public dialogRef: MatDialogRef<any>,private router: Router,private quotebuyservice:QuoteBuyServiceService) { }

  ngOnInit(): void {
    this.cancerdisease=this.quotebuyservice.getCancerData();
    this.heartdisease=this.quotebuyservice.getHeartDiseaseData();

    console.log("cancer",this.cancerdisease);
    console.log("heart",this.heartdisease);

  }

  onDone() {
    this.dialogRef.close(QuoteMngquoteLifeconcludepopupComponent);
    this.router.navigate(['Quotes/ManageQuotes']);

  }

}
