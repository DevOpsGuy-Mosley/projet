import { Component, EventEmitter, Input, Output } from "@angular/core";
import { DomSanitizer, SafeResourceUrl } from "@angular/platform-browser";

@Component({
  selector: "app-payment-bywave-process",
  templateUrl: "./payment-bywave-process.component.html",
  styleUrls: ["./payment-bywave-process.component.scss"],
})
export class PaymentBywaveProcessComponent {
  @Input() waveScannerUrl: string;
  @Output() goBackEvent = new EventEmitter<unknown>();

  constructor(private sanitizer: DomSanitizer) {}

  getWaveScannerSafeUrl(): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(this.waveScannerUrl);
  }

  goBack() {
    this.goBackEvent.emit(true);
  }
}
