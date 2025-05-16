import { Component } from "@angular/core";
import { DomSanitizer, SafeResourceUrl } from "@angular/platform-browser";

@Component({
  selector: "app-commission-dashbord-views",

  templateUrl: "./commission-dashbord-views.component.html",
  styleUrl: "./commission-dashbord-views.component.scss",
})
export class CommissionDashbordViewsComponent {
  constructor(private sanitizer: DomSanitizer) {}

  getWaveScannerSafeUrl(): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(
      "https://dev-agportal-cqb2hebpfydsdcdf.z01.azurefd.net/hangfire",
    );
  }
}
