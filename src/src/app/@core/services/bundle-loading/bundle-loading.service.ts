import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { Injectable } from "@angular/core";
import {
  NavigationCancel,
  NavigationEnd,
  NavigationError,
  NavigationStart,
  Router,
} from "@angular/router";
import { filter } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class BundleLoadingService {
  constructor(
    private router: Router,
    public loaderSrvice: BasicLoaderService,
  ) {}

  onBundleLoad() {
    this.router.events
      .pipe(
        filter(
          (event) =>
            event instanceof NavigationStart ||
            event instanceof NavigationEnd ||
            event instanceof NavigationCancel ||
            event instanceof NavigationError,
        ),
      )
      .subscribe((event) => {
        if (event instanceof NavigationStart) {
          this.loaderSrvice.handleBundleLoading(true);
          return;
        }

        this.loaderSrvice.handleBundleLoading(false);
      });
  }
}
