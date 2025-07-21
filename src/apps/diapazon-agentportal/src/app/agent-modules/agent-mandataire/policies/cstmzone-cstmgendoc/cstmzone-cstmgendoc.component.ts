import { formatToStandartDate } from "&app/@core/utils/format-date";
import { getSubscriptionProductType } from "&app/@core/utils/get-subscription-product-type";
import {
  CUSTOMER_DOC_COLUNMS,
  CUSTOMER_DOC_FILTER_FIELDS,
  CUSTOMER_DOC_CLICKABLE_FIELDS,
  CUSTOMER_DOC_SORT_FIELD,
} from "&app/@shares/constants/policies";
import {
  CustomerDocumentsResp,
  PaidQuotesByAgentDetails,
} from "&app/agent-modules/models";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { DatePipe } from "@angular/common";
import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-cstmzone-cstmgendoc",
  templateUrl: "./cstmzone-cstmgendoc.component.html",
  styleUrls: ["./cstmzone-cstmgendoc.component.scss"],
})
export class CstmzoneCstmgendocComponent implements OnInit {
  quoteDetails: PaidQuotesByAgentDetails[];

  colunms = CUSTOMER_DOC_COLUNMS;
  filterFields = CUSTOMER_DOC_FILTER_FIELDS;
  clickableFields = CUSTOMER_DOC_CLICKABLE_FIELDS;
  sortField = CUSTOMER_DOC_SORT_FIELD;
  policyDetailsToTable: any;

  constructor(
    private customerServiceService: CustomerServiceService,
    private quoteServiceService: QuoteServiceService,
    private datepipe: DatePipe,
  ) {}

  ngOnInit() {
    this.getPaidQuotesByAgent();
  }

  getPaidQuotesByAgent() {
    this.quoteServiceService.getPaidQuotesByAgent().subscribe((data) => {
      this.quoteDetails = data.quoteDetails;
      this.quoteDetails.map((value: PaidQuotesByAgentDetails) => {
        value.birthDate =
          formatToStandartDate(value.birthDate, this.datepipe) ?? "";

        return value;
      });
    });
  }

  getPaidQuotesByStore() {
    this.quoteServiceService.getPaidQuotesByStore().subscribe((data) => {
      this.quoteDetails = data.quoteDetails;
    });
  }
  handleFieldClick(policySelected: {
    item: PaidQuotesByAgentDetails;
    field: string;
  }) {
    if (policySelected.field === "uploadbtn") {
      this.downloadDoc(policySelected.item);
    }
  }

  downloadDoc(quoteDetail: { orderId: string; productCode: number }) {
    const dataReq = {
      orderId: quoteDetail.orderId,
      documentType: 0,
      SubscriptionProductType: getSubscriptionProductType(
        quoteDetail.productCode,
      ) as number,
    };
    this.customerServiceService
      .getCustomerDocuments(dataReq)
      .subscribe((data) => {
        this.downloadFiles(data);
      });
  }

  downloadFiles(data: CustomerDocumentsResp[]) {
    data.forEach((item) => {
      const blob = this.base64ToBlob(item.content);
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = item.name;
      link.click();
      window.URL.revokeObjectURL(url);
    });
  }

  private base64ToBlob(base64: string): Blob {
    const byteString = atob(base64);
    const arrayBuffer = new ArrayBuffer(byteString.length);
    const int8Array = new Uint8Array(arrayBuffer);
    for (let i = 0; i < byteString.length; i++) {
      int8Array[i] = byteString.charCodeAt(i);
    }
    return new Blob([arrayBuffer], { type: "application/octet-stream" });
  }

  fnInputSerach(isSearch: boolean) {
    if (isSearch) {
      this.getPaidQuotesByStore();
    }
  }

  fnCheckShowall(isChecked: boolean) {
    if (isChecked) {
      this.getPaidQuotesByStore();
    } else {
      this.quoteDetails = [];
    }
  }
}
