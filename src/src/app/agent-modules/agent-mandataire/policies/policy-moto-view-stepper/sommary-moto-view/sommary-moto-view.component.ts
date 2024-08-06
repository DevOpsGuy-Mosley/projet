import {
  NgSignaturePadOptions,
  SignaturePadComponent,
} from "@almothafar/angular-signature-pad";
import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";
import { FormGroup } from "@angular/forms";

@Component({
  selector: "app-sommary-moto-view",
  templateUrl: "./sommary-moto-view.component.html",
  styleUrls: ["./sommary-moto-view.component.scss"],
})
export class SommaryMotoViewComponent implements OnInit {
  @Input() managerViewMotoSteperForms: FormGroup;
  @Output() EditEvent = new EventEmitter<number>();
  public _signature = "";
  public propagateChange: Event;
  sign = false;
  public signaturePad: SignaturePadComponent;
  public signaturePadOptions: NgSignaturePadOptions = {
    minWidth: 5,
    canvasWidth: 500,
    canvasHeight: 300,
  };

  constructor() {}

  ngOnInit(): void {}

  btnEditContractInfo() {
    this.EditEvent.emit(0);
  }

  btnEditInsurerInfo() {
    this.EditEvent.emit(1);
  }
  btnEditBenificiaryDetails() {
    this.EditEvent.emit(2);
  }

  get signature() {
    return this._signature;
  }

  set signature(value: string) {
    this._signature = value;
  }

  public writeValue(value: string) {
    if (!value) {
      return;
    }
    this._signature = value;
  }

  public registerOnChange(fn: Event) {
    this.propagateChange = fn;
  }

  public clear() {
    this.signature = "";
  }

  btnClearSign() {
    this.signaturePad.clear();
    this.sign = false;
  }

  handleSumaryDetails() {}
}
