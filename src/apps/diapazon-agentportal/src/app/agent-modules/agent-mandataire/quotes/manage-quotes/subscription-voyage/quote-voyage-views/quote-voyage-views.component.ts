import { FormateNumbeService } from "&app/@core/services/formte-number.service";
import { TranslationService } from "&app/@core/utils";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import {
  CustomerDS,
  CustomerReq,
  CustomerResp,
  ViewLifeQuotesReq,
} from "&app/agent-modules/models";
import {
  QuotesAzVoyageCalcQuoteResp,
  ViewVoyageQuoteResp,
} from "&app/agent-modules/models/azVoyage.module";
import { AzVoyageService } from "&app/agent-modules/services/az-voyage/az-voyage.service";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { ActivatedRoute } from "@angular/router";
import { Subject, take, takeUntil } from "rxjs";

@Component({
  selector: "app-quote-voyage-views",
  templateUrl: "./quote-voyage-views.component.html",
  styleUrl: "./quote-voyage-views.component.scss",
})
export class QuoteVoyageViewsComponent implements OnInit {
  private unsubscribe: Subject<unknown> = new Subject<unknown>();
  customerResp: CustomerResp;
  customerdetails: CustomerDS;

  VoyageQuoteViewForms: FormGroup;
  quoteId: string;
  customerId: string;
  customerReq: CustomerReq = { customerId: 0 };
  quoteSelectedId: string;
  viewVoyageQuoteResp: ViewVoyageQuoteResp;
  voyageQuoteDetails: QuotesAzVoyageCalcQuoteResp;

  constructor(
    private formBuilder: FormBuilder,
    private translationService: TranslationService,
    private route: ActivatedRoute,
    private basicLoaderService: BasicLoaderService,
    private customerservice: CustomerServiceService,
    private azVoyageService: AzVoyageService,
    public formateNumbeService: FormateNumbeService,
  ) {
    this.translationService.handleTranslation();
    this.handleFGviewAutoQuote();
  }

  ngOnInit() {
    this.quoteSelectedId = this.route.snapshot?.paramMap.get("quoteId") ?? "";

    this.getQueryParams();
  }

  getQueryParams() {
    this.route.params.subscribe((params) => {
      const { quoteId, customerId } = params;
      this.quoteId = quoteId ?? "";
      this.customerId = customerId ?? "";
      this.customerReq.customerId = Number(this.customerId);
    });
    this.getCustomerDetail();
  }

  getCustomerDetail() {
    this.basicLoaderService.handleBundleLoading(true);
    this.customerservice
      .getCustomerDetails(this.customerReq)
      .pipe(take(1), takeUntil(this.unsubscribe))
      .subscribe({
        next: (data: CustomerResp) => {
          if (data.apistatus) {
            this.customerResp = data;
            this.customerdetails = this.customerResp.customerdetails;
            const viewVoyageQuoteReq = {
              customerEmail: this.customerdetails.emailId,
              customerid: this.customerId,
              quoteid: this.quoteSelectedId,
            };

            this.viewVoyageQuote(viewVoyageQuoteReq);
          }
        },
        error: () => {
          this.basicLoaderService.handleBundleLoading(false);
        },
      });
  }

  viewVoyageQuote(viewVoyageQuoteReq: ViewLifeQuotesReq) {
    this.azVoyageService
      .viewVoyageQuote(viewVoyageQuoteReq)
      .pipe(take(1), takeUntil(this.unsubscribe))
      .subscribe({
        next: (data) => {
          this.basicLoaderService.handleBundleLoading(false);
          this.viewVoyageQuoteResp = data;
          this.voyageQuoteDetails = this.viewVoyageQuoteResp.saveQuoteReqObj;
        },
        error: () => {
          this.basicLoaderService.handleBundleLoading(false);
        },
      });
  }

  handleFGviewAutoQuote() {
    this.VoyageQuoteViewForms = this.formBuilder.group({
      radSubscriptionmodl: [{ value: "", disabled: true }],
      radAssistanceType: [{ value: "", disabled: true }],
    });
  }

  trackByGarantie(
    _: unknown,
    item: {
      garantie: string;
    },
  ): string {
    return item.garantie;
  }
}
