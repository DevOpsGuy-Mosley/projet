import { NgSignaturePadOptions, SignaturePadComponent } from '@almothafar/angular-signature-pad';
import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-policy-mngpolicy-viewprotecta-sumry',
  templateUrl: './policy-mngpolicy-viewprotecta-sumry.component.html',
  styleUrls: ['./policy-mngpolicy-viewprotecta-sumry.component.scss']
})
export class PolicyMngpolicyViewprotectaSumryComponent implements OnInit {

  @Output() EditEvent = new EventEmitter<number>();
  @ViewChild('signature')

  public signaturePad: SignaturePadComponent;
  public signaturePadOptions: NgSignaturePadOptions = { // passed through to szimek/signature_pad constructor
    minWidth: 5,
    canvasWidth: 500,
    canvasHeight: 300
  };

  public _signature: any = null;
  sign: boolean=false;
  public propagateChange: Function;

  mail:string='';
  pdt:string='';
  policyno:string='';

  fgSummary=this.formBuilder.group({

    txtStatus:new FormControl({ value: '', disabled: true }),
    numDeathCapital:new FormControl({ value: '', disabled: true }),
    numContribution:new FormControl({ value: '', disabled: true }),
    numPeriodicity:new FormControl({ value: '', disabled: true }),
    txtLastName:new FormControl({ value: '', disabled: true }),
    txtFirstName:new FormControl({ value: '', disabled: true }),
    dteDob:new FormControl({ value: '', disabled: true }),
    txtPlaceOfBirth:new FormControl({ value: '', disabled: true }),
    txtSex:new FormControl({ value: '', disabled: true }),
    txtIdCardNature:new FormControl({ value: '', disabled: true }),
    txtIdCardNo:new FormControl({ value: '', disabled: true }),
    phnPhoneNo:new FormControl({ value: '', disabled: true }),
    mailEmailId:new FormControl({ value: '', disabled: true }),
    txtGeographicalAddress:new FormControl({ value: '', disabled: true }),
    txtPostalAddress:new FormControl({ value: '', disabled: true }),
    txtMatrimonialStatus:new FormControl({ value: '', disabled: true }),
    txtProfession:new FormControl({ value: '', disabled: true }),
    txtStructure:new FormControl({ value: '', disabled: true }),
    txtBankName:new FormControl({ value: '', disabled: true }),
    txtAgency:new FormControl({ value: '', disabled: true }),
    txtBankAccID:new FormControl({ value: '', disabled: true }),
    txtLastName2:new FormControl({ value: '', disabled: true }),
    txtFirstName2:new FormControl({ value: '', disabled: true }),
    dteDob2:new FormControl({ value: '', disabled: true }),
    txtPlaceOfBirth2:new FormControl({ value: '', disabled: true }),
    txtSex2:new FormControl({ value: '', disabled: true }),
    txtIdCardNature2:new FormControl({ value: '', disabled: true }),
    txtIdCardNo2:new FormControl({ value: '', disabled: true }),
    phnPhoneNo2:new FormControl({ value: '', disabled: true }),
    mailEmailId2:new FormControl({ value: '', disabled: true }),
    txtGeographicalAddress2:new FormControl({ value: '', disabled: true }),
    txtPostalAddress2:new FormControl({ value: '', disabled: true }),
    txtMatrimonialStatus2:new FormControl({ value: '', disabled: true }),
    txtProfession2:new FormControl({ value: '', disabled: true }),
    txtStructure2:new FormControl({ value: '', disabled: true }),
    txtBankName2:new FormControl({ value: '', disabled: true }),
    txtAgency2:new FormControl({ value: '', disabled: true }),
    benfFormControl:new FormControl({ value: '', disabled: true }),
    txtBankAccID2:new FormControl({ value: '', disabled: true }),

  });


  constructor(private dialog: MatDialog,private formBuilder: FormBuilder) { }

  ngOnInit(): void {
  }

  btnEditContractInfo(){
    this.EditEvent.emit(0);
  }

  btnEditSubscriberInfo(){
    this.EditEvent.emit(1);
  }
  btnEditInsurerInfo(){
    this.EditEvent.emit(2);
  }
  btnEditBenificiaryDetails(){
    this.EditEvent.emit(3);
  }

  get signature(): any {
    return this._signature;
  }

  set signature(value: any) {
    this._signature = value;
    console.log('set signature to ' + this._signature);
    console.log('signature data :');
    this.propagateChange(this.signature);
  }

  public writeValue(value: any): void {
    if (!value) {
      return;
    }
    this._signature = value;
  }

  public registerOnChange(fn: any): void {
    this.propagateChange = fn;
  }

  public registerOnTouched(): void {
    // no-op
  }



  public drawBegin(): void {


  }

  public drawComplete(): void {

  }

  public clear(): void {
    this.signature = '';
  }

  signPadDraw(sign:any){
    console.log('Begin Drawing',sign);

  }

  btnClearSign() {
    this.signaturePad.clear();
    this.sign=false;
  }

  fnSummarySubmit(){

  }

}
