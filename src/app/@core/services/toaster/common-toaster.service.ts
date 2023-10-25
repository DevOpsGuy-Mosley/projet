import { toastPayload } from '&app/@shares/models';
import { Injectable } from '@angular/core';
import { IndividualConfig, ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root'
})
export class CommonToasterService {

  constructor(private toastr: ToastrService) {}

  showToast(toast: toastPayload) {
    const timeIc ={
      timeOut: 3500,
      closeButton: true,
    } as IndividualConfig
    
    this.toastr.show(
      toast.message,
      toast.title,
      timeIc,
      'toast-' + toast.type
    );
  }
}
