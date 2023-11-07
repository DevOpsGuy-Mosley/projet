import { Component, OnInit, ViewChild } from '@angular/core';
import { MatStepper } from '@angular/material/stepper';
import { Router } from '@angular/router';
import { QuoteMngquoteBuyAutoDrvrinfoComponent } from '../quote-mngquote-buy-auto-drvrinfo/quote-mngquote-buy-auto-drvrinfo.component';
import { QuoteMngquoteBuyAutoOwnerinfoComponent } from '../quote-mngquote-buy-auto-ownerinfo/quote-mngquote-buy-auto-ownerinfo.component';
import { QuoteMngquoteBuyAutoPaysummaryComponent } from '../quote-mngquote-buy-auto-paysummary/quote-mngquote-buy-auto-paysummary.component';
import { QuoteMngquoteBuyAutoSummaryComponent } from '../quote-mngquote-buy-auto-summary/quote-mngquote-buy-auto-summary.component';
import { QuoteMngquoteBuyAutoVhclinfoComponent } from '../quote-mngquote-buy-auto-vhclinfo/quote-mngquote-buy-auto-vhclinfo.component';

@Component({
  selector: 'app-quote-mngquote-buystpr-auto',
  templateUrl: './quote-mngquote-buystpr-auto.component.html',
  styleUrls: ['./quote-mngquote-buystpr-auto.component.scss']
})
export class QuoteMngquoteBuystprAutoComponent implements OnInit {

  @ViewChild('stepper') myStepper: MatStepper;
@ViewChild (QuoteMngquoteBuyAutoOwnerinfoComponent) childQuoteMngquoteBuyAutoOwnerinfoComponent:QuoteMngquoteBuyAutoOwnerinfoComponent;
@ViewChild (QuoteMngquoteBuyAutoVhclinfoComponent) childQuoteMngquoteBuyAutoVhclinfoComponent:QuoteMngquoteBuyAutoVhclinfoComponent;
@ViewChild (QuoteMngquoteBuyAutoDrvrinfoComponent) childQuoteMngquoteBuyAutoDrvrinfoComponent:QuoteMngquoteBuyAutoDrvrinfoComponent;
@ViewChild (QuoteMngquoteBuyAutoSummaryComponent) childQuoteMngquoteBuyAutoSummaryComponent:QuoteMngquoteBuyAutoSummaryComponent;
@ViewChild (QuoteMngquoteBuyAutoPaysummaryComponent) childQuoteMngquoteBuyAutoPaysummaryComponent:QuoteMngquoteBuyAutoPaysummaryComponent;

checkaccpt:boolean=false;

  constructor(private router: Router) { }

  ngOnInit(): void {
  }

  async btnNextDriverInfo()
  {
   await  this.childQuoteMngquoteBuyAutoOwnerinfoComponent.fnSubmit_BuyOwnerInfo();
   await this.childQuoteMngquoteBuyAutoVhclinfoComponent.fnSubmit_BuyVechlInfo();
   await this.childQuoteMngquoteBuyAutoDrvrinfoComponent.fnSubmit_BuydriverInfo();
   await  this.childQuoteMngquoteBuyAutoSummaryComponent.onView();
 
  }
  stepperIndexChange(event:any){

    setTimeout(() => {this.myStepper.selectedIndex =event;}, 1);
  
}

Checkaccept(event:any){
  this.checkaccpt=event;
  }

  btnNextSummary(){
    this.childQuoteMngquoteBuyAutoSummaryComponent.fnSummary();
  }
  async handleSave(){



      this.childQuoteMngquoteBuyAutoPaysummaryComponent.Submit();
     


  }

}
