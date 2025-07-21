import { TranslationService } from "&app/@core/utils";
import { GetContractDTO } from "&app/partners/sgci/modules/auto.modules";
import { AutoService } from "&app/partners/sgci/services/auto/auto.service";
import { CommonModule } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { DomSanitizer, SafeResourceUrl } from "@angular/platform-browser";
import { ActivatedRoute, Router } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";

@Component({
  selector: "app-payment-sycapay-page",
  standalone: true,
  imports: [CommonModule, TranslateModule, MatIconModule, MatButtonModule],
  templateUrl: "./payment-sycapay-page.component.html",
  styleUrl: "./payment-sycapay-page.component.scss",
})
export class PaymentSycapayPageComponent implements OnInit {
  paymentPage = "";
  iframeUrl: SafeResourceUrl | null = null;
  emailAllianz = "saci-relationclient@sanlamallianz.com";

  timeoutIdPaymentDeadlines: NodeJS.Timeout;
  getContractData: GetContractDTO;
  contractGenerateSuccess = false;
  contractGenerateFailed = false;

  constructor(
    private route: ActivatedRoute,
    private sanitizer: DomSanitizer,
    private autoService: AutoService,
    private router: Router,
    private translationService: TranslationService,
  ) {
    this.translationService.handleTranslation();
  }
  ngOnInit(): void {
    this.getQueryParams();
  }

  getQueryParams() {
    this.getContractData = this.autoService.contractData;

    this.route.queryParams.subscribe((params) => {
      this.paymentPage = params.paymentPage;

      this.handleGetIframeUrl(this.paymentPage);
    });
  }

  handleGetIframeUrl(paymentPage: string): void {
    const cleanHtml = this.cleanHtml(paymentPage);
    const blob = new Blob([cleanHtml], { type: "text/html" });
    const blobUrl = URL.createObjectURL(blob);
    this.iframeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(blobUrl);

    this.getContract();
  }

  cleanHtml(html: string): string {
    return html.replace(/\\/g, "");
  }

  getContract() {
    setTimeout(() => {
      this.autoService.getContract(this.getContractData).subscribe({
        next: (response: any) => {
          console.log("response", response);
          this.contractGenerateSuccess = true;
          this.contractGenerateFailed = false;
        },
        error: () => {
          this.contractGenerateFailed = true;
          this.contractGenerateSuccess = false;
        },
      });
    }, 8000);
  }

  onClose() {
    this.router.navigate(["/Partners/SGCI/Auto"]);
  }
}
