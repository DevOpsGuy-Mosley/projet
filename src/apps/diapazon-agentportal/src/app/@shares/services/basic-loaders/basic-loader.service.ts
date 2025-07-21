import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class BasicLoaderService {
  private isLoadingSubject = new BehaviorSubject<boolean>(false);
  private isBundleLoadingSubject = new BehaviorSubject<boolean>(false);
  private isRequestLoadingSubject = new BehaviorSubject<boolean>(false);

  isLoading$ = this.isLoadingSubject.asObservable();
  isBundleLoading$ = this.isBundleLoadingSubject.asObservable();
  isRequestLoading$ = this.isRequestLoadingSubject.asObservable();

  handleBundleLoading(isLoading: boolean) {
    this.isBundleLoadingSubject.next(isLoading);

    this.isRequestLoading$.subscribe((isRequestLoading) => {
      if (isLoading || isRequestLoading) {
        this.isLoadingSubject.next(true);
      } else {
        this.isLoadingSubject.next(false);
      }
    });
  }

  handleRequestLoading(isLoading: boolean) {
    this.isRequestLoadingSubject.next(isLoading);

    this.isBundleLoading$.subscribe((isBundleLoading) => {
      if (isLoading || isBundleLoading) {
        this.isLoadingSubject.next(true);
      } else {
        this.isLoadingSubject.next(false);
      }
    });
  }
}
