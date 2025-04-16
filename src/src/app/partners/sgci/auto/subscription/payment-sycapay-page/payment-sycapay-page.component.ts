import { CommonModule } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { DomSanitizer, SafeResourceUrl } from "@angular/platform-browser";
import { ActivatedRoute } from "@angular/router";

@Component({
  selector: "app-payment-sycapay-page",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./payment-sycapay-page.component.html",
  styleUrl: "./payment-sycapay-page.component.scss",
})
export class PaymentSycapayPageComponent implements OnInit {
  paymentPage = "";
  iframeUrl: SafeResourceUrl | null = null;

  constructor(
    private route: ActivatedRoute,
    private sanitizer: DomSanitizer,
  ) {}
  ngOnInit(): void {
    this.getQueryParams();
  }

  getQueryParams() {
    this.route.queryParams.subscribe((params) => {
      this.paymentPage = params.paymentPage;
      this.handleGetIframeUrl(this.paymentPage);
    });
  }

  handleGetIframeUrl(paymentPage: string): void {
    console.log("iframeUrl ==>", this.iframeUrl);

    const cleanHtml = this.cleanHtml(paymentPage);
    const blob = new Blob([cleanHtml], { type: "text/html" });
    const blobUrl = URL.createObjectURL(blob);
    this.iframeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(blobUrl);
  }

  cleanHtml(html: string): string {
    return html.replace(/\\/g, "");
  }
}
