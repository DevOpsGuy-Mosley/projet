import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  ComponentRef,
  Inject,
  OnDestroy,
  ViewChild,
  ViewContainerRef,
} from "@angular/core";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";

@Component({
  selector: "app-dialog",
  template: ` <div class="dialog-container">
    <ng-template #target></ng-template>
  </div>`,
  styleUrls: ["./dialog.component.scss"],
})
export class DialogComponent implements OnDestroy, AfterViewInit {
  @ViewChild("target", { read: ViewContainerRef }) vcRef!: ViewContainerRef;

  //this will hold the component reference
  private componentRef!: ComponentRef<any>;

  constructor(
    private dialogRef: MatDialogRef<DialogComponent>,
    private cdref: ChangeDetectorRef,
    @Inject(MAT_DIALOG_DATA)
    public data: {
      component: any;
      data: any;
    },
  ) {
    this.dialogRef.disableClose = true;
  }

  ngAfterViewInit() {
    this.componentRef = this.vcRef.createComponent(this.data.component);

    this.cdref.detectChanges();
  }

  ngOnDestroy() {
    if (this.componentRef) {
      this.componentRef.destroy();
    }
  }
}
