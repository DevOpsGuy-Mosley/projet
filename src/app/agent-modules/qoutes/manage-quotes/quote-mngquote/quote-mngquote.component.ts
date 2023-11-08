import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, NavigationExtras, Params, Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { Table } from 'primeng/table';
import { Subscription } from 'rxjs';

import { QuoteGetquoteProtectaConcludepopupComponent } from '../../getquote/quote-getquote-protecta-concludepopup/quote-getquote-protecta-concludepopup.component';
import { DlgCommonPaymentFailerstatusComponent } from '&app/agent-modules/dlg-common-payment-failerstatus/dlg-common-payment-failerstatus.component';
import { DlgCommonPaymentStatusComponent } from '&app/agent-modules/dlg-common-payment-status/dlg-common-payment-status.component';
import {
  CustomerReq,
  CustomerResp,
  CustomerDS,
} from '&app/agent-modules/models/CustomerDS';
import {
  ApaQuoteCalcResp,
  ViewAutoQuoteResp,
  ViewMotorcycleQuoteResp,
} from '&app/agent-modules/models/NonLifeQuoteDs';
import {
  AZProductSubConcludeReq,
  AZProductSubConcludeResp,
} from '&app/agent-modules/models/ProtectaConcludeDS';
import { Errors } from '&app/agent-modules/models/commonDS';
import { CustomerServiceService } from '&app/agent-modules/services/customer-service.service';
import { QuoteBuyServiceService } from '&app/agent-modules/services/quote-buy-service.service';
import { QuoteServiceService } from '&app/agent-modules/services/quote-service.service';
import {
  QuoteDetailsResp,
  QuoteDetails,
  ViewLifeQuotesReq,
  ViewLifeQuoteResp,
  ViewprotectaQuoteResp,
  ViewapaQuoteResp,
} from '&app/agent-modules/models/QuotesDS';
import {
  BuypolicyDocuments,
  Payment,
  LifeSubscriptionRequest,
  ConcludSubsLife,
  GetPurchasePolicyDetailsReq,
  GetPurchasePolicyDetailsResp,
} from '&app/agent-modules/models/subscriptionDS';
import { UserModule } from '&app/@shares';
import { QUOTE_DETAILS } from '&app/@shares/fakeData/qoute-list';
import { QuoteBuyData } from '&app/agent-modules/models/QueryDS';
import { ProductCode, ProductName } from '&app/agent-modules/models';


@Component({
  selector: 'app-quote-mngquote',
  templateUrl: './quote-mngquote.component.html',
  styleUrls: ['./quote-mngquote.component.scss'],
  providers: [MessageService],
})

export class QuoteMngquoteComponent implements OnInit {
  customerReq: CustomerReq = {
    customerId: 0,
  };

  customerResp: CustomerResp;
  customerDS: CustomerDS;
  quoteDetailsResp: QuoteDetailsResp;
  quoteDetails: QuoteDetails[] = [];
  quoteDetailsList: QuoteDetails[] = [];
  quotenewDetailsList: QuoteDetails[] = QUOTE_DETAILS;

  viewLifeQuotesReq: ViewLifeQuotesReq = {
    quoteid: '',
    customerid: '',
    customerEmail: '',
    agentcode: '',
  };
  viewLifeQuoteResp: ViewLifeQuoteResp;
  viewprotectaQuoteResp: ViewprotectaQuoteResp;
  viewapaQuoteResp: ViewapaQuoteResp;

  agentDtls: UserModule;
  apaQuoteCalcResp: ApaQuoteCalcResp;
  viewAutoQuoteResp: ViewAutoQuoteResp;
  viewMotorcycleQuoteResp: ViewMotorcycleQuoteResp;

  totalcount: number = 0;
  convertedcount: number = 0;
  activecount: number = 0;
  expiringcount: number = 0;
  expiredcount: number = 0;
  myFormCustomerSrch = this.formBuilder.group({
    searchFormControl: new FormControl(''),
  });
  datavisibilty: boolean = false;
  buypolicyDocuments: BuypolicyDocuments = {
    files: [],
    sign: '',
  };
  payment: Payment = {
    paymentID: '',
    amount: 0,
    date: '',
    status: '',
    channelCode: '',
  };

  lifeSubscriptionRequest: LifeSubscriptionRequest = {
    subscriberEmail: '',
    planCode: 0,
    bankCode: '',
    bankBranchCode: '',
    accountNumber: '',
    monthlyContribution: 0,
    annualDeathPremium: 0,
    guaranteedCapital: 0,
    periodicity: '',
    durationOfContribution: 0,
    retirementAge: 0,
    insureds: [],
    beneficiaries: [],
    payment: this.payment,
    representativeAgentCode: '',
  };

  concludSubsLife: ConcludSubsLife = {
    cutomerEmailId: '',
    quoteID: '',
    docTypeName: '',
    totalAmount: 0,
    productCode: 0,
    buypolicyDocuments: this.buypolicyDocuments,
    lifeSubscriptionRequestObj: this.lifeSubscriptionRequest,
  };

  errors: Errors = {
    errorrCode: '',
    actualError: '',
    errorrTitle: '',
    errorrMessage: '',
  };

  PurchasePolicyDetailsReq: GetPurchasePolicyDetailsReq = {
    orderid: '',
  };
  PurchasePolicyDetailsResp: GetPurchasePolicyDetailsResp = {
    paymentStatus: false,
    contractNo: '',
    apiStatus: false,
    apiErrorDtls: this.errors,
  };
  aZProductSubConcludeReq: AZProductSubConcludeReq = {
    customerEmail: '',
    quoteID: '',
  };
  aZProductSubConcludeResp: AZProductSubConcludeResp;

  id: string;
  page: number;
  sub: Subscription;
  oderID: string;
  searchinput: string = '';
  quoteid: string = '';
  protectavalidation: number;

  constructor(
    private dialog: MatDialog,
    private quoteservice: QuoteServiceService,
    private formBuilder: FormBuilder,
    private router: Router,
    private messageService: MessageService,
    private customerservice: CustomerServiceService,
    private quoteBuyService: QuoteBuyServiceService,
    private route: ActivatedRoute,
  ) {}

  ngOnInit() {
    this.getQoutesList();

    this.sub = this.route.queryParams.subscribe((params: Params) => {
      this.oderID = params['oderid'] || '';
    });
  }

  getQoutesList() {
    this.quoteservice.getAgentQuotes()
      .subscribe(async (data) => {
        this.quoteDetailsResp = data;
        this.activecount = this.quoteDetailsResp.activequoteCount;
        this.totalcount = this.quoteDetailsResp.totalquoteCount;
        this.expiredcount = this.quoteDetailsResp.expiredquoteCount;
        this.expiringcount = this.quoteDetailsResp.expiringquoteCount;
        this.convertedcount = this.quoteDetailsResp.convertedquoteCount;
        this.quotenewDetailsList  = this.quoteDetailsResp.quoteDetails
        this.quoteservice.setQuoteDetails(this.quoteDetailsResp);
      });
  }

  handleDisplayBuy(quoteDetailsList: {
    productName: string;
    guaranteedCapital: number;
  }): string {
    return this.handleBuyClickCondition(quoteDetailsList) ? 'conclude' : 'buy';
  }

  onBuy(quoteBuyData: QuoteBuyData) {
    const conditionData = {
      productName: quoteBuyData.productName,
      guaranteedCapital: Number(quoteBuyData.guaranteedCapital),
    };
   
    if (this.handleBuyClickCondition(conditionData)) {
      this.onConclude(quoteBuyData.quoteID);
    } else {
      this.onSubscribe(quoteBuyData);
    }
  }

  handleBuyClickCondition(quoteDetailsList: {
    productName: string;
    guaranteedCapital: number;
  }): boolean {
    const { productName, guaranteedCapital } = quoteDetailsList;
    const amountToClose: number = 3000000;
    const guaranteedCapitalToNumber = Number(guaranteedCapital) 
    return (
      productName.toUpperCase() === ProductName.AZ_ASSURE_PROTECT && guaranteedCapitalToNumber > amountToClose
    );
  }

  async ngAfterViewInit(): Promise<void> {
    if (this.oderID != '') {
      this.PurchasePolicyDetailsReq.orderid = this.oderID;
      (
        await this.quoteBuyService.GetPurchasePolicyDetails(
          this.PurchasePolicyDetailsReq
        )
      ).subscribe({
        next: (data: GetPurchasePolicyDetailsResp) => {
          this.PurchasePolicyDetailsResp = data;
          if (this.PurchasePolicyDetailsResp.apiStatus) {
            this.quoteBuyService.setPurchasePolicyDetailsResp(
              this.PurchasePolicyDetailsResp
            );
            this.dialog.open(DlgCommonPaymentStatusComponent, {
              height: '60%',
              width: '60%',
            });
          }
        },
        error: () => {
          this.dialog.open(DlgCommonPaymentFailerstatusComponent, {
            height: '60%',
            width: '60%',
          });
        },
      });
    }
  }

  fnInputSerach(value: string) {
    this.searchinput = value;
    if (value.length > 0) {
      this.datavisibilty = true;
      if (!this.quoteDetailsList.length) {
        this.quoteservice
          .getAgentQuotesByStore()
          .subscribe(async (data) => {
            this.quoteDetailsResp = data;
            if (this.quoteDetailsResp.apiStatus) {
              this.quoteDetailsList = this.quoteDetailsResp.quoteDetails;
              this.quotenewDetailsList = this.quoteDetailsList;
              this.activecount = this.quoteDetailsList.length;
            }
          });
      } else {
        this.quotenewDetailsList = this.quoteDetailsList;
      }
    } else if (!value.length) {
      this.datavisibilty = false;
    }
  }

  fnTableRecord(event: any) {
    if (this.searchinput.length > 0) {
      let succssmesage = event.filteredValue.length + ' Records Found ';
      this.showTopCenter('success', 'Success', succssmesage);
    }
  }

  showTopCenter(severity: string = 'info', summary: string, detail: string) {
    this.messageService.add({
      key: 'tc',
      severity: 'success',
      summary: summary,
      detail: detail,
      life: 1000,
    });
  }

  visibility: boolean;
  fnCheckShowall(d: boolean, table: Table) {
    if (d) {
      table.reset();
      this.visibility = d;
      this.quoteDetailsList = this.quoteDetailsResp.quoteDetails;
      this.quotenewDetailsList = this.quoteDetailsList;

      let succssmesage = this.quotenewDetailsList.length + ' Records Found ';
      this.showTopCenter('success', 'Success', succssmesage);
    } else {
      this.visibility = d;
      this.quotenewDetailsList = [];
    }
    this.datavisibilty = d;
  }

  async onSubscribe(quoteBuyData: QuoteBuyData) {
    const {
      customerName,
      emailID,
      customerID,
      quoteID,
      productName,
      productCode,
      guaranteedCapital,
    } = quoteBuyData;

    sessionStorage.setItem('custmrname', customerName);
    sessionStorage.setItem('mail', emailID);
    sessionStorage.setItem('custmrid', customerID?.toString());
    sessionStorage.setItem('quotid', quoteID?.toString());
    sessionStorage.setItem('prodtcode', productCode?.toString());
    this.customerReq.customerId = customerID;
    sessionStorage.setItem('pdtname', productName.toUpperCase());
    sessionStorage.setItem('guarancaptl', guaranteedCapital);

    if (productCode === ProductCode.AZ_ASSURE_PROTECT) {
      this.viewLifeQuotesReq.customerEmail = '';
      this.viewLifeQuotesReq.customerid = customerID?.toString();
      this.viewLifeQuotesReq.quoteid = quoteID?.toString();
      this.quoteservice.setQuoteId(this.viewLifeQuotesReq.quoteid);

       this.getCustomerDetail()

    } else if (productCode === ProductCode.AZ_ASSUR_SOLIDAS) {
      this.viewLifeQuotesReq.customerEmail = '';
      this.viewLifeQuotesReq.customerid = customerID?.toString();
      this.viewLifeQuotesReq.quoteid = quoteID?.toString();

      (await this.customerservice.getCustomerDetails(this.customerReq)).subscribe(
        async (data:any) => {
          this.customerResp = data;
          if (this.customerResp.apistatus) {
            sessionStorage.setItem(
              'buysolidas',
              JSON.stringify(this.customerResp)
            );

            (
              await this.quoteservice.LifeQuotesView(this.viewLifeQuotesReq)
            ).subscribe(async (data) => {
              this.viewLifeQuoteResp = data;
              if (this.viewLifeQuoteResp.apistatus) {
                this.quoteservice.setLifeQuoteDetails(this.viewLifeQuoteResp);

                this.router.navigate(['Quotes/ManageQuotes/BuyQuotesSolidas']);
              }
            });
          }
        }
      );
    } else if (productCode === ProductCode.AZ_ASSUR_ETUDES) {
   
      this.viewLifeQuotesReq.customerEmail = '';
      this.viewLifeQuotesReq.customerid = customerID?.toString();
      this.viewLifeQuotesReq.quoteid = quoteID?.toString();
      this.router.navigate(['Quotes/ManageQuotes/BuyQuotesEtudes']);

      this.customerservice.getCustomerDetails(this.customerReq).subscribe(
         (data:any) => {
          this.customerResp = data;
          if (this.customerResp.apistatus) {
            sessionStorage.setItem(
              'buyetudes',
              JSON.stringify(this.customerResp)
            );
             this.quoteservice.LifeQuotesView(this.viewLifeQuotesReq)
            .subscribe( (data) => {
              this.viewLifeQuoteResp = data;
              if (this.viewLifeQuoteResp.apistatus) {
                this.quoteservice.setLifeQuoteDetails(this.viewLifeQuoteResp);
                localStorage.setItem('QUOTE_DETAILS', JSON.stringify(this.viewLifeQuoteResp))

                this.router.navigate(['Quotes/ManageQuotes/BuyQuotesEtudes']);
              }
            });
          }
        }
      );
    } else if (productCode === ProductCode.AZ_ASSUR_APA) {
      this.viewLifeQuotesReq.customerEmail = '';
      this.viewLifeQuotesReq.customerid = customerID?.toString();
      this.viewLifeQuotesReq.quoteid = quoteID?.toString();

      (await this.customerservice.getCustomerDetails(this.customerReq)).subscribe(
        async (data:any) => {
          this.customerResp = data;
          if (this.customerResp.apistatus) {
            sessionStorage.setItem('buyapa', JSON.stringify(this.customerResp));

            (
              await this.quoteservice.APAQuoteView(this.viewLifeQuotesReq)
            ).subscribe(async (data) => {
              this.viewapaQuoteResp = data;
              if (this.viewapaQuoteResp.apistatus) {
                await this.quoteservice.setApaQuoteDetails(
                  this.viewapaQuoteResp
                );
                localStorage.setItem('QUOTE_DETAILS', JSON.stringify(this.viewapaQuoteResp))
                this.router.navigate(['Quotes/ManageQuotes/BuyQuoteApa']);
              }
            });
          }
        }
      );
    } else if (productCode ===ProductCode.AZ_ASSUR_RETRAITE) {
      this.viewLifeQuotesReq.customerEmail = '';
      this.viewLifeQuotesReq.customerid = customerID?.toString();
      this.viewLifeQuotesReq.quoteid = quoteID?.toString();

      (await this.customerservice.getCustomerDetails(this.customerReq)).subscribe(
        async (data:any) => {
          this.customerResp = data;
          if (this.customerResp.apistatus) {
            (
              await this.quoteservice.LifeQuotesView(this.viewLifeQuotesReq)
            ).subscribe(async (data) => {
              this.viewLifeQuoteResp = data;
              if (this.viewLifeQuoteResp.apistatus) {
                sessionStorage.setItem(
                  'buyretraite',
                  JSON.stringify(this.customerResp)
                );
                this.quoteservice.setLifeQuoteDetails(this.viewLifeQuoteResp);
                localStorage.setItem('QUOTE_DETAILS', JSON.stringify(this.viewLifeQuoteResp))
                this.router.navigate(['Quotes/ManageQuotes/BuyQuotesothrs']);
              }
            });
          }
        }
      );
    } else if (productCode ===ProductCode.AZ_ASSUR_AUTO) {
      this.viewLifeQuotesReq.customerEmail = '';
      this.viewLifeQuotesReq.customerid = customerID?.toString();
      this.viewLifeQuotesReq.quoteid = quoteID?.toString();

      (await this.customerservice.getCustomerDetails(this.customerReq)).subscribe(
        async (data:any) => {
          this.customerResp = data;
          if (this.customerResp.apistatus) {
            (
              await this.quoteservice.AutoQuoteView(this.viewLifeQuotesReq)
            ).subscribe(async (data) => {
              this.viewAutoQuoteResp = data;
              if (this.viewAutoQuoteResp.apistatus) {
                this.quoteBuyService.g_SetCustomerRespForbuy(
                  this.customerResp.customerdetails
                );
                await this.quoteservice.setAutoQuoteDetails(
                  this.viewAutoQuoteResp
                );
                localStorage.setItem('QUOTE_DETAILS', JSON.stringify(this.viewAutoQuoteResp))
                this.router.navigate(['Quotes/ManageQuotes/BuyQuoteAuto']);
              }
            });
          }
        }
      );
    } else if (productCode ===ProductCode.AZ_ASSUR_MOTOR) {
      this.viewLifeQuotesReq.customerEmail = '';
      this.viewLifeQuotesReq.customerid = customerID?.toString();
      this.viewLifeQuotesReq.quoteid = quoteID?.toString();

      (await this.customerservice.getCustomerDetails(this.customerReq)).subscribe(
        async (data:any) => {
          this.customerResp = data;
          if (this.customerResp.apistatus) {
            (
              await this.quoteservice.AutoQuoteView(this.viewLifeQuotesReq)
            ).subscribe(async (data) => {
              this.viewAutoQuoteResp = data;
              if (this.viewAutoQuoteResp.apistatus) {
                this.quoteBuyService.g_SetCustomerRespForbuy(
                  this.customerResp.customerdetails
                );
                await this.quoteservice.setAutoQuoteDetails(
                  this.viewAutoQuoteResp
                );
                localStorage.setItem('QUOTE_DETAILS', JSON.stringify(this.viewAutoQuoteResp))
                this.router.navigate(['Quotes/ManageQuotes/BuyQuoteAuto']);
              }
            });
          }
        }
      );
    }
  }

  getCustomerDetail(){
    this.customerservice.getCustomerDetails(this.customerReq).subscribe(
      (data:any) => {
       this.customerResp = data;
       if (this.customerResp.apistatus) {
         sessionStorage.setItem(
           'buyprotecta',
           JSON.stringify(this.customerResp)
         );
         this.handleViewProtectaQuotes();
       }
     }
   );
  }

  handleViewProtectaQuotes(){
    this.quoteservice.viewProtectaQuotes(this.viewLifeQuotesReq)
    .subscribe( (data) => {
        this.viewprotectaQuoteResp = data;
        if (this.viewprotectaQuoteResp.apistatus) {
          this.quoteservice.setProtectaQuoteDetails(
            this.viewprotectaQuoteResp
          );
          localStorage.setItem('QUOTE_DETAILS', JSON.stringify(this.viewprotectaQuoteResp))
          this.router.navigate(['Quotes/ManageQuotes/BuyQuoteProtecta']);
        }
      });
  }

  async viewrouterto(quoteDetailsList:{ 
    quoteid: string,
    customerid: string,
    customerEmail: string,
    productCode: number}) {
      const {
        quoteid,
        customerid,
        productCode,} = quoteDetailsList
    if (productCode === ProductCode.AZ_ASSUR_ETUDES) {
      this.viewLifeQuotesReq.customerEmail = '';
      this.viewLifeQuotesReq.customerid = customerid?.toString();
      this.viewLifeQuotesReq.quoteid = quoteid?.toString();
      (
        await this.quoteservice.LifeQuotesView(this.viewLifeQuotesReq)
      ).subscribe(async (data) => {
        this.viewLifeQuoteResp = data;
        if (this.viewLifeQuoteResp.apistatus) {
          this.quoteservice.setLifeQuoteDetails(this.viewLifeQuoteResp);
          this.router.navigate(['Quotes/ManageQuotes/ViewEtudes']);
        }
      });
    } else if (productCode == ProductCode.AZ_ASSUR_SOLIDAS) {
      this.viewLifeQuotesReq.customerEmail = '';
      this.viewLifeQuotesReq.customerid = customerid?.toString();
      this.viewLifeQuotesReq.quoteid = quoteid?.toString();

      (
        await this.quoteservice.LifeQuotesView(this.viewLifeQuotesReq)
      ).subscribe(async (data) => {
        this.viewLifeQuoteResp = data;
        if (this.viewLifeQuoteResp.apistatus) {
          this.quoteservice.setLifeQuoteDetails(this.viewLifeQuoteResp);
          localStorage.setItem('QUOTE_DETAILS', JSON.stringify(this.viewLifeQuoteResp))
          this.router.navigate(['Quotes/ManageQuotes/ViewSolidas']);
        }
      });
    } else if (productCode === ProductCode.AZ_ASSUR_RETRAITE) {
      this.viewLifeQuotesReq.customerEmail = '';
      this.viewLifeQuotesReq.customerid = customerid.toString();
      this.viewLifeQuotesReq.quoteid = quoteid.toString();

      (
        await this.quoteservice.LifeQuotesView(this.viewLifeQuotesReq)
      ).subscribe(async (data) => {
        this.viewLifeQuoteResp = data;
        if (this.viewLifeQuoteResp.apistatus) {
          this.quoteservice.setLifeQuoteDetails(this.viewLifeQuoteResp);
          localStorage.setItem('QUOTE_DETAILS', JSON.stringify(this.viewLifeQuoteResp))
          this.router.navigate(['Quotes/ManageQuotes/ViewRetraite']);
        }
      });
    } else if (productCode === ProductCode.AZ_ASSURE_PROTECT) {
      this.viewLifeQuotesReq.customerEmail = '';
      this.viewLifeQuotesReq.customerid = customerid.toString();
      this.viewLifeQuotesReq.quoteid = quoteid.toString();

      (
        await this.quoteservice.viewProtectaQuotes(this.viewLifeQuotesReq)
      ).subscribe(async (data) => {
        this.viewprotectaQuoteResp = data;
        if (this.viewprotectaQuoteResp.apistatus) {
          this.quoteservice.setProtectaQuoteDetails(this.viewprotectaQuoteResp);
          this.router.navigate(['Quotes/ManageQuotes/ViewProtecta']);
        }
      });
    } else if (productCode === ProductCode.AZ_ASSUR_APA) {
      this.viewLifeQuotesReq.customerEmail = '';
      this.viewLifeQuotesReq.customerid = customerid.toString();
      this.viewLifeQuotesReq.quoteid = quoteid.toString();

      (await this.quoteservice.APAQuoteView(this.viewLifeQuotesReq)).subscribe(
        async (data) => {
          this.viewapaQuoteResp = data;
          if (this.viewapaQuoteResp.apistatus) {
            this.quoteservice.setApaQuoteDetails(this.viewapaQuoteResp);
            this.router.navigate(['Quotes/ManageQuotes/ViewApa']);
          }
        }
      );
    } else if (productCode === ProductCode.AZ_ASSUR_AUTO) {
      this.viewLifeQuotesReq.customerEmail = '';
      this.viewLifeQuotesReq.customerid = customerid.toString();
      this.viewLifeQuotesReq.quoteid = quoteid.toString();

      (await this.quoteservice.AutoQuoteView(this.viewLifeQuotesReq)).subscribe(
        async (data) => {
          this.viewAutoQuoteResp = data;
          if (this.viewAutoQuoteResp.apistatus) {
            this.quoteservice.setAutoQuoteDetails(this.viewAutoQuoteResp);
            this.router.navigate(['Quotes/ManageQuotes/ViewAuto']);
          }
        }
      );
    } else if (productCode === ProductCode.AZ_ASSUR_MOTOR) {
      this.viewLifeQuotesReq.customerEmail = '';
      this.viewLifeQuotesReq.customerid = customerid.toString();
      this.viewLifeQuotesReq.quoteid = quoteid.toString();

      (
        await this.quoteservice.MotorQuoteView(this.viewLifeQuotesReq)
      ).subscribe(async (data) => {
        this.viewMotorcycleQuoteResp = data;
        if (this.viewMotorcycleQuoteResp.apistatus) {
          this.quoteservice.setMotorQuoteDetails(this.viewMotorcycleQuoteResp);
          this.router.navigate(['Quotes/ManageQuotes/ViewMotor']);
        }
      });
    }
  }

   onConclude(quoteid: number) {
    this.aZProductSubConcludeReq.quoteID = quoteid?.toString();
    this.aZProductSubConcludeReq.customerEmail = '';
    this.quoteservice.ConcludeProtectaSubscription(this.aZProductSubConcludeReq)
    .subscribe(async (data) => {
      this.aZProductSubConcludeResp = data;
      if (this.aZProductSubConcludeResp.apiStatus) {
        this.dialog.open(QuoteGetquoteProtectaConcludepopupComponent);
      }
    });
  }
}
