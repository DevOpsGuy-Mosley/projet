import { NgSignaturePadOptions } from "&app/@shares/models/signature-pad.model";
import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  AfterViewInit,
  ViewChild,
  Output,
} from "@angular/core";

import { SignaturePadComponent } from "../signature-pad.component";

@Component({
  selector: "app-signature-field",
  template: '<canvas class="signature-pad-canvas"></canvas>',
  styleUrl: "./signature-field.component.scss",
})
export class SignatureFieldComponent implements AfterViewInit {
  @ViewChild(SignaturePadComponent) public signaturePad: SignaturePadComponent;

  @Input() options: NgSignaturePadOptions;
  @Input() quality: number;
  @Input() imageType: string;

  @Output() public signatureChanged: EventEmitter<string> =
    new EventEmitter<string>();

  public nativeElement: HTMLElement;

  private _signature: string;
  private onChange: (value: string) => void;
  onTouched: () => void;

  get signature(): string {
    return this._signature;
  }

  set signature(value: any) {
    this._signature = value;
    this.signatureChanged.emit(value);
    this.onChange(this.signature);
  }

  constructor(private _elementRef: ElementRef) {
    this.nativeElement = this._elementRef.nativeElement;
  }

  public ngAfterViewInit(): void {
    this.signaturePad.clear();
  }

  public randomBackgroundColor() {
    const r = this.getRandomNumber(255);
    const g = this.getRandomNumber(255);
    const b = this.getRandomNumber(255);

    this.signaturePad.changeBackgroundColor(`rgb(${r},${g},${b})`);
  }

  getRandomNumber(max: number): number {
    return Math.round(Math.random() * max);
  }

  public writeValue(value: string): void {
    this._signature = value;
    this._updateSignaturePadData(value);
  }

  public registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  public registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  public drawBegin(): void {
    console.log("Begin Drawing");
  }

  public drawComplete(data: any): void {
    if (data) {
      this.signature = this.signaturePad.toDataURL(
        this.imageType,
        this.quality,
      );
    } else {
      this.signature = "";
    }
  }

  public clear(): void {
    this.signaturePad.clear();
    this.signature = "";
  }

  private _updateSignaturePadData(value: string) {
    if (this.signaturePad && value) {
      this.signaturePad.fromDataURL(value);
      console.log("Signature data :", this.signaturePad.toData());
    }
  }
}
