import { uploadFile } from "&app/@core/utils/upload-file";
import {
  BasicAutoClaimInfo,
  SubmitAutoClaimInfo,
  SubmitClaimInfoResp,
} from "&app/agent-modules/models/InfoServiceDS";
import { Files } from "&app/agent-modules/models/subscriptionDS";
import { Component, EventEmitter, OnInit, Output } from "@angular/core";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";

@Component({
  selector: "app-claim-mngclaim-int-autocont",
  templateUrl: "./claim-mngclaim-int-autocont.component.html",
  styleUrls: ["./claim-mngclaim-int-autocont.component.scss"],
})
export class ClaimMngclaimIntAutocontComponent implements OnInit {
  @Output()
  inputChanged: EventEmitter<boolean> = new EventEmitter<boolean>();

  basicAutoClaimInfo: BasicAutoClaimInfo = {
    registration: "",
    age: "",
    vehiclebrand: "",
    formula: "",
    licensenumber: "",
    conductName: "",
    category: "",
    addressResidence: "",
    typeAccident: "",
    date: "",
    time: "",
    location: "",
    circumstances: "",
    visibledamage: "",
    anyoneElseInjured: false,
    nameAddressInjuredlist: [],
    firstName: "",
    lastName: "",
    reasonforClaim: "",
    agency: "",
    dateIAD: "",
    bankAccountNumber: "",
  };
  file: Files[] = [
    {
      content: "",
      doctype: 0,
      name: "",
    },
  ];
  submitAutoClaimInfo: SubmitAutoClaimInfo = {
    customerID: 0,
    customerEmailID: "",
    customerComments: "",
    policyNo: "",
    policyProductName: "",
    relationType: 0,
    claimType: 9,
    productName: 4,
    sLACategory: 0,
    files: this.file,
    basicClaimInfo: this.basicAutoClaimInfo,
  };

  submitClaimInfoResp: SubmitClaimInfoResp;

  hideRequired = true;

  drivinglicense = "Sélectionnez le fichier";
  drivinglicensefile: Files;

  myFormClaimInitClaimActiveCont: FormGroup;

  constructor(private formBuilder: FormBuilder) {
    this.handleFormClaimInitClaimActiveCont();
  }

  ngOnInit(): void {
    this.myFormClaimInitClaimActiveCont
      .get("contractnumFormControl")
      ?.setValidators([Validators.required]);
    this.myFormClaimInitClaimActiveCont
      .get("productnameFormControl")
      ?.setValidators([Validators.required]);
    this.myFormClaimInitClaimActiveCont
      .get("regFormControl")
      ?.setValidators([Validators.required]);
    this.myFormClaimInitClaimActiveCont
      .get("vehiclebrandFormControl")
      ?.setValidators([Validators.required]);
    this.myFormClaimInitClaimActiveCont
      .get("licenseFormControl")
      ?.setValidators([Validators.required]);
    this.myFormClaimInitClaimActiveCont.updateValueAndValidity();

    this.myFormClaimInitClaimActiveCont.patchValue({
      contractnumFormControl: sessionStorage.getItem("contno") || "",
      productnameFormControl: "AZ Assurance Auto",
    });
  }
  onChange(event: Event) {
    const tempfile: Files = uploadFile(event);

    this.drivinglicensefile = tempfile;
    this.drivinglicense = tempfile.name;
  }

  onSubmitContractInfo() {
    if (this.myFormClaimInitClaimActiveCont.valid) {
      this.submitAutoClaimInfo.policyNo =
        this.myFormClaimInitClaimActiveCont.value.contractnumFormControl;
      // this.submitAutoClaimInfo.productName=this.myFormClaimInitClaimActiveCont.value.productnameFormControl;
      this.submitAutoClaimInfo.basicClaimInfo.registration =
        this.myFormClaimInitClaimActiveCont.value.regFormControl;
      this.submitAutoClaimInfo.basicClaimInfo.vehiclebrand =
        this.myFormClaimInitClaimActiveCont.value.vehiclebrandFormControl;
      this.submitAutoClaimInfo.files = [];
      this.submitAutoClaimInfo.files.push(this.drivinglicensefile);
      sessionStorage.setItem(
        "ContractInfo",
        JSON.stringify(this.submitAutoClaimInfo),
      );
    }
  }

  handleFormClaimInitClaimActiveCont() {
    this.myFormClaimInitClaimActiveCont = this.formBuilder.group({
      contractnumFormControl: new FormControl(""),
      productnameFormControl: new FormControl(""),
      regFormControl: new FormControl(""),
      vehiclebrandFormControl: new FormControl(""),
    });
  }
}
