import { Component, OnInit, ViewChild } from '@angular/core';
import { MatStepper } from '@angular/material/stepper';
import { MessageService } from 'primeng/api';
import { QuoteMngquoteBuyAgentinfoComponent } from '../quote-mngquote-buy-agentinfo/quote-mngquote-buy-agentinfo.component';
import { QuoteMngquoteBuyBenfdtlsComponent } from '../quote-mngquote-buy-benfdtls/quote-mngquote-buy-benfdtls.component';
import { QuoteMngquoteBuyContinfoComponent } from '../quote-mngquote-buy-continfo/quote-mngquote-buy-continfo.component';
import { QuoteMngquoteBuyMedicdtlsComponent } from '../quote-mngquote-buy-medicdtls/quote-mngquote-buy-medicdtls.component';
import { QuoteMngquoteBuyPaysummaryLifeComponent } from '../quote-mngquote-buy-paysummary-life/quote-mngquote-buy-paysummary-life.component';
import { QuoteMngquoteBuyProtectaContinfoComponent } from '../quote-mngquote-buy-protecta-continfo/quote-mngquote-buy-protecta-continfo.component';
import { QuoteMngquoteBuyProtectaMedicdtlsComponent } from '../quote-mngquote-buy-protecta-medicdtls/quote-mngquote-buy-protecta-medicdtls.component';
import { QuoteMngquoteBuyProtectaPaysumaryComponent } from '../quote-mngquote-buy-protecta-paysumary/quote-mngquote-buy-protecta-paysumary.component';
import { QuoteMngquoteBuyProtectaSummaryComponent } from '../quote-mngquote-buy-protecta-summary/quote-mngquote-buy-protecta-summary.component';
import { QuoteMngquoteBuyPrsnlinfoComponent } from '../quote-mngquote-buy-prsnlinfo/quote-mngquote-buy-prsnlinfo.component';
import { QuoteMngquoteBuySummaryComponent } from '../quote-mngquote-buy-summary/quote-mngquote-buy-summary.component';

@Component({
  selector: 'app-quote-mngquote-buystpr-protecta',
  templateUrl: './quote-mngquote-buystpr-protecta.component.html',
  styleUrls: ['./quote-mngquote-buystpr-protecta.component.scss'],
  providers: [MessageService],
})
export class QuoteMngquoteBuystprProtectaComponent implements OnInit {
  @ViewChild('stepper') myStepper: MatStepper;
  @ViewChild(QuoteMngquoteBuyAgentinfoComponent)
  childQuoteMngquoteBuyAgentinfo: QuoteMngquoteBuyAgentinfoComponent;
  @ViewChild(QuoteMngquoteBuyPrsnlinfoComponent)
  childQuoteMngquoteBuyPrsnlinfo: QuoteMngquoteBuyPrsnlinfoComponent;
  @ViewChild(QuoteMngquoteBuyProtectaContinfoComponent)
  childQuoteMngquoteBuyProtectaContinfo: QuoteMngquoteBuyProtectaContinfoComponent;
  @ViewChild(QuoteMngquoteBuyProtectaMedicdtlsComponent)
  childQuoteMngquoteBuyProtectaMedicdtls: QuoteMngquoteBuyProtectaMedicdtlsComponent;
  @ViewChild(QuoteMngquoteBuyBenfdtlsComponent)
  childQuoteMngquoteBuyBenfdtls: QuoteMngquoteBuyBenfdtlsComponent;
  @ViewChild(QuoteMngquoteBuyProtectaSummaryComponent)
  childQuoteMngquoteBuyProtectaSummary: QuoteMngquoteBuyProtectaSummaryComponent;
  @ViewChild(QuoteMngquoteBuyProtectaPaysumaryComponent)
  childQuoteMngquoteBuyProtectaPaysumary: QuoteMngquoteBuyProtectaPaysumaryComponent;

  selectedIndex = 0;
  agentinfo: boolean = false;
  checkaccpt: boolean = false;
  cancervalue: boolean = false;
  benificiaryvalidation: boolean = false;
  selectbeneficiary: boolean = true;
  cancerheartvalue: boolean = false;

  constructor(private messageService: MessageService) {}

  ngOnInit() {}
  
  ngOndestroy() {
    sessionStorage.removeItem('arbenificiarylife');
    sessionStorage.removeItem('buysolidas');
    sessionStorage.removeItem('setornot');
  }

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
    if (this.childQuoteMngquoteBuyProtectaContinfo) {
      this.childQuoteMngquoteBuyProtectaContinfo.onSubmitContratInfo();
    }
  }

  handleHealthDetails() {
    if (this.childQuoteMngquoteBuyProtectaMedicdtls) {
      this.childQuoteMngquoteBuyProtectaMedicdtls.onSubmitHealthDetails();
    }
  }

  handleBeneficiary() {
    if (this.childQuoteMngquoteBuyBenfdtls) {
      this.childQuoteMngquoteBuyBenfdtls.onSubmitBeneficiary();
    }
    this.childQuoteMngquoteBuyProtectaSummary.onsteppernext();
  }

  handleSumary() {
    if (this.childQuoteMngquoteBuyProtectaSummary) {
      this.childQuoteMngquoteBuyProtectaSummary.onSubmitSumary();
    }
  }

  handleConclude() {
    if (this.childQuoteMngquoteBuyProtectaSummary) {
      this.childQuoteMngquoteBuyProtectaSummary.onSubmitConclude();
    }
  }

  async handleSave() {
    if (this.childQuoteMngquoteBuyProtectaPaysumary) {
      this.childQuoteMngquoteBuyProtectaPaysumary.Submit();
    }
  }
}
