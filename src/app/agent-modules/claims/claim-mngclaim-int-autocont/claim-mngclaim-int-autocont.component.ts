import {
  BasicAutoClaimInfo,
  SubmitAutoClaimInfo,
  SubmitClaimInfoResp,
  DocType,
} from "&app/agent-modules/models/InfoServiceDS";
import { Files } from "&app/agent-modules/models/subscriptionDS";
import { Component, EventEmitter, OnInit, Output } from "@angular/core";
import { FormBuilder, FormControl, Validators } from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";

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

  myFormClaimInitClaimActiveCont = this.formBuilder.group({
    contractnumFormControl: new FormControl(""),
    productnameFormControl: new FormControl(""),
    regFormControl: new FormControl(""),
    vehiclebrandFormControl: new FormControl(""),
  });

  constructor(
    private formBuilder: FormBuilder,
    private dialog: MatDialog
  ) {}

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
    const tempfile: Files = {
      content: "",
      doctype: 0,
      name: "",
    };
    const target = event.target as HTMLInputElement;
    const file: File = (target.files as FileList)[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      if (reader.result != null) {
        tempfile.content = reader.result.toString() || "";
      }
    };
    tempfile.name = file.name as string;
    tempfile.doctype =
      this.getFileType(
        tempfile?.name?.split(".")?.pop()?.toUpperCase() as string
      ) || 0;

    this.drivinglicensefile = tempfile;
    this.drivinglicense = tempfile.name;
  }

  getFileType(type: string) {
    if (type == "CSV" || type == "XLS") {
      return DocType.XLS;
    }
    if (type == "XLSX") {
      return DocType.XLSX;
    }
    if (type == "PDF") {
      return DocType.PDF;
    }
    if (type == "JPG") {
      return DocType.JPG;
    }
    if (type == "PNG") {
      return DocType.PNG;
    }
    return 0;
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
        JSON.stringify(this.submitAutoClaimInfo)
      );
    }
  }
}
