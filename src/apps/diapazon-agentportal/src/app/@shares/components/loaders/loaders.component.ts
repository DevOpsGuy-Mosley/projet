import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-loaders",
  template: `
    <div
      *ngIf="loaderSrvice.isLoading$ | async"
      class="d-flex justify-content-center align-items-center loader-container">
      <mat-spinner mode="indeterminate"></mat-spinner>
    </div>
  `,
  styleUrls: ["./loaders.component.scss"],
})
export class LoadersComponent implements OnInit {
  constructor(public loaderSrvice: BasicLoaderService) {}

  ngOnInit(): void {}
}
