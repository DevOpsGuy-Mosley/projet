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
    //create component dynamically
    this.componentRef = this.vcRef.createComponent(this.data.component);
    //pass some data to component
    // this.componentRef.instance.initComponent({ ...this.data.data });
    //subscribe to the event emitter of component
    // this.componentRef.instance?.onSubmit.subscribe((data: any) => {
    //   this.dialogRef.close(data);
    // });
    //detect changes
    this.cdref.detectChanges();
  }

  ngOnDestroy() {
    if (this.componentRef) {
      this.componentRef.destroy();
    }
  }
}
