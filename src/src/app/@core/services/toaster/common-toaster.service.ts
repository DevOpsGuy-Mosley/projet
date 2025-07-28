import { TranslationService } from "&app/@core/utils";
import { toastPayload } from "&app/@shares/models";
import { Injectable } from "@angular/core";
import { IndividualConfig, ToastrService } from "ngx-toastr";

@Injectable({
  providedIn: "root",
})
export class CommonToasterService {
  errorrMessage = "";

  constructor(
    private toastr: ToastrService,
    private translationService: TranslationService,
  ) {}

  showToast(toast: toastPayload) {
    const timeIc = {
      timeOut: toast.timeOut ? toast.timeOut : 5000,
      closeButton: true,
    } as IndividualConfig;

    this.toastr.show(
      this.handleMessage(toast.messageKey),
      this.handleMessage(toast.title),
      timeIc,
      "toast-" + toast.type,
    );
  }

  handleMessage(messageKey: string) {
    this.translationService
      .handleTranslateMessage(messageKey)
      .subscribe((message) => {
        this.errorrMessage = message;
      });
    return this.errorrMessage;
  }
}
