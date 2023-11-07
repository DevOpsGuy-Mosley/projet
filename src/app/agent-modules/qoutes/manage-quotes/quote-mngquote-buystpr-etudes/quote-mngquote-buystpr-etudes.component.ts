import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatStepper } from '@angular/material/stepper';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { QuoteMngquoteBuyAgentinfoComponent } from '../quote-mngquote-buy-agentinfo/quote-mngquote-buy-agentinfo.component';
import { QuoteMngquoteBuyBenfdtlsComponent } from '../quote-mngquote-buy-benfdtls/quote-mngquote-buy-benfdtls.component';
import { QuoteMngquoteBuyContinfoComponent } from '../quote-mngquote-buy-continfo/quote-mngquote-buy-continfo.component';
import { QuoteMngquoteBuyMedicdtlsComponent } from '../quote-mngquote-buy-medicdtls/quote-mngquote-buy-medicdtls.component';
import { QuoteMngquoteBuyPaysummaryLifeComponent } from '../quote-mngquote-buy-paysummary-life/quote-mngquote-buy-paysummary-life.component';
import { QuoteMngquoteBuyPrsnlinfoComponent } from '../quote-mngquote-buy-prsnlinfo/quote-mngquote-buy-prsnlinfo.component';
import { QuoteMngquoteBuySummaryComponent } from '../quote-mngquote-buy-summary/quote-mngquote-buy-summary.component';

@Component({
  selector: 'app-quote-mngquote-buystpr-etudes',
  templateUrl: './quote-mngquote-buystpr-etudes.component.html',
  styleUrls: ['./quote-mngquote-buystpr-etudes.component.scss'],
  providers: [MessageService],
})
export class QuoteMngquoteBuystprEtudesComponent implements OnInit {
  @ViewChild('stepper') myStepper: MatStepper;
  @ViewChild(QuoteMngquoteBuyAgentinfoComponent)
  childQuoteMngquoteBuyAgentinfo: QuoteMngquoteBuyAgentinfoComponent;
  @ViewChild(QuoteMngquoteBuyPrsnlinfoComponent)
  childQuoteMngquoteBuyPrsnlinfo: QuoteMngquoteBuyPrsnlinfoComponent;
  @ViewChild(QuoteMngquoteBuyContinfoComponent)
  childQuoteMngquoteBuyContinfo: QuoteMngquoteBuyContinfoComponent;
  @ViewChild(QuoteMngquoteBuyMedicdtlsComponent)
  childQuoteMngquoteBuyMedicdtls: QuoteMngquoteBuyMedicdtlsComponent;
  @ViewChild(QuoteMngquoteBuyBenfdtlsComponent)
  childQuoteMngquoteBuyBenfdtls: QuoteMngquoteBuyBenfdtlsComponent;
  @ViewChild(QuoteMngquoteBuySummaryComponent)
  childQuoteMngquoteBuySummary: QuoteMngquoteBuySummaryComponent;
  @ViewChild(QuoteMngquoteBuyPaysummaryLifeComponent)
  childQuoteMngquoteBuyPaysummaryLife: QuoteMngquoteBuyPaysummaryLifeComponent;

  selectedIndex = 0;
  agentinfo: boolean = false;
  checkaccpt: boolean = false;
  benificiaryvalidation: boolean = false;
  selectbeneficiary: boolean = true;
  cancervalue: boolean = false;
  cancerheartvalue: boolean = false;

  constructor(
    private router: Router,
    private dialog: MatDialog,
    private messageService: MessageService
  ) {}

  ngOnInit() {}

  showTopCenter(severity: string = 'info', summary: string, detail: string) {
    this.messageService.add({
      key: 'tc',
      severity: 'success',
      summary: summary,
      detail: detail,
      life: 3000,
    });
  }

  stepperIndexChange(event: any) {
    setTimeout(() => {
      this.myStepper.selectedIndex = event;
    }, 1);
    console.log(event);
  }
  Checkaccept(event: any) {
    this.checkaccpt = event;
  }

  CancerValueChange(event: any) {
    this.cancervalue = event;
  }

  CancerHeartValueChange(event: any) {
    this.cancerheartvalue = event;
  }

  BeneficiaryValidation(event: any) {
    this.benificiaryvalidation = event;
  }

  SelectBeneficiary(event: any) {
    this.selectbeneficiary = event;
  }

  agentInfoValidity(data: boolean) {
    this.agentinfo = data;
  }
  
  btnAgentInfo() {
    if (this.childQuoteMngquoteBuyAgentinfo) {
      this.childQuoteMngquoteBuyAgentinfo.fnAgentInfo();
    }
  }
  handlePersonelInfo() {
    if (this.childQuoteMngquoteBuyPrsnlinfo) {
      this.childQuoteMngquoteBuyPrsnlinfo.onSubmitPersonelInfo();
    }
  }

  handleContratInfo() {
    if (this.childQuoteMngquoteBuyContinfo) {
      this.childQuoteMngquoteBuyContinfo.onSubmitContratInfo();
    }
  }

  handleHealthDetails() {
    if (this.childQuoteMngquoteBuyMedicdtls) {
      this.childQuoteMngquoteBuyMedicdtls.onSubmitHealthDetails();
    }
  }

  handleBeneficiary() {
    if (this.childQuoteMngquoteBuyBenfdtls) {
      this.childQuoteMngquoteBuyBenfdtls.onSubmitBeneficiary();
    }

    this.childQuoteMngquoteBuySummary.onsteppernext();
  }

  handleSumary() {
    if (this.childQuoteMngquoteBuySummary) {
      this.childQuoteMngquoteBuySummary.onSubmitSumary();
    }
  }

  async handleSave() {
    if (this.childQuoteMngquoteBuyPaysummaryLife) {
      this.childQuoteMngquoteBuyPaysummaryLife.Submit();
    }
  }

  handleConclude() {
    if (this.childQuoteMngquoteBuySummary) {
      this.childQuoteMngquoteBuySummary.onSubmitConclude();
    }
  }
}
