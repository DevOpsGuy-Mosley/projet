import { DialogComponent } from "&app/@shares/components/dialog/dialog.component";
import { Injectable } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";

@Injectable({
  providedIn: "root",
})
export class DialogService {
  constructor(private dialog: MatDialog) {}

  public showDialog<T, D>(dynamicComponent: T, data?: D) {
    return this.dialog.open(DialogComponent, {
      data: {
        component: dynamicComponent,
        data: data,
      },
    });
  }
}
