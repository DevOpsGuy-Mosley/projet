import { DatePipe } from "@angular/common";
import { Component, EventEmitter, Inject, OnInit, Output } from "@angular/core";
import { FormBuilder, FormControl, Validators } from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";
import { ClaimMngclaimIntAutoacdntAddinjuredComponent } from "../claim-mngclaim-int-autoacdnt-addinjured/claim-mngclaim-int-autoacdnt-addinjured.component";
import {
  BasicAutoClaimInfo,
  SubmitAutoClaimInfo,
  SubmitClaimInfoResp,
  DocType,
} from "&app/agent-modules/models/InfoServiceDS";
import { Files } from "&app/agent-modules/models/subscriptionDS";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
import { translateCalendar } from "&app/@core/utils/translate-calendar";

@Component({
  selector: "app-claim-mngclaim-int-autoacdnt",
  templateUrl: "./claim-mngclaim-int-autoacdnt.component.html",
  styleUrls: ["./claim-mngclaim-int-autoacdnt.component.scss"],
})
export class ClaimMngclaimIntAutoacdntComponent implements OnInit {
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

  crash = "Sélectionnez le fichier";
  crashfile: Files;
  techvisit = "Sélectionnez le fichier";
  techvisitfile: Files;
  greycard = "Sélectionnez le fichier";
  greycardfile: Files;

  hidebutton = false;

  hideRequired = true;

  ngSelect = "No";

  myFormClaimInitClaimActiveAccident = this.formBuilder.group({
    typeofclaimFormControl: new FormControl(""),
    dateFormControl: new FormControl(""),
    timeFormControl: new FormControl(""),
    locationFormControl: new FormControl(""),
    circumstanceFormControl: new FormControl(""),
    visibledamageFormControl: new FormControl(""),
    injuredpeopleFormControl: new FormControl(""),
    crashpicFormControl: new FormControl(""),
    techvisitFormControl: new FormControl(""),
    greycardFormControl: new FormControl(""),
  });

  constructor(
    private formBuilder: FormBuilder,
    private dialog: MatDialog,
    private datepipe: DatePipe,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    translateCalendar(this._locale, this._adapter);
  }

  ngOnInit() {
    this.myFormClaimInitClaimActiveAccident
      .get("typeofclaimFormControl")
      ?.setValidators([Validators.required]);
    this.myFormClaimInitClaimActiveAccident
      .get("dateFormControl")
      ?.setValidators([Validators.required]);
    this.myFormClaimInitClaimActiveAccident
      .get("timeFormControl")
      ?.setValidators([Validators.required]);
    this.myFormClaimInitClaimActiveAccident
      .get("locationFormControl")
      ?.setValidators([Validators.required]);
    this.myFormClaimInitClaimActiveAccident
      .get("circumstanceFormControl")
      ?.setValidators([Validators.required]);
    this.myFormClaimInitClaimActiveAccident
      .get("visibledamageFormControl")
      ?.setValidators([Validators.required]);
    this.myFormClaimInitClaimActiveAccident
      .get("injuredpeopleFormControl")
      ?.setValidators([Validators.required]);
    this.myFormClaimInitClaimActiveAccident
      .get("crashpicFormControl")
      ?.setValidators([Validators.required]);
    this.myFormClaimInitClaimActiveAccident
      .get("techvisitFormControl")
      ?.setValidators([Validators.required]);
    this.myFormClaimInitClaimActiveAccident
      .get("greycardFormControl")
      ?.setValidators([Validators.required]);
    this.myFormClaimInitClaimActiveAccident.updateValueAndValidity();
  }

  onAddInjured() {
    this.dialog.open(ClaimMngclaimIntAutoacdntAddinjuredComponent);
  }

  onChangeCrash(event: Event) {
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
        tempfile?.name?.split(".")?.pop()?.toUpperCase() as string,
      ) || 0;
    this.crashfile = tempfile;
    this.crash = tempfile.name;
  }

  onChangeTechVisit(event: Event) {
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
        tempfile?.name?.split(".")?.pop()?.toUpperCase() as string,
      ) || 0;
    this.techvisitfile = tempfile;
    this.techvisit = tempfile.name;
  }

  onChangeGreyCard(event: Event) {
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
        tempfile?.name?.split(".")?.pop()?.toUpperCase() as string,
      ) || 0;
    this.greycardfile = tempfile;
    this.greycard = tempfile.name;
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

  onInjured(value: string) {
    if (value == "Yes") {
      this.hidebutton = true;
    } else if (value == "No") {
      this.hidebutton = false;
    }
  }

  onSubmitAccidentInfo() {
    if (this.myFormClaimInitClaimActiveAccident.valid) {
      this.submitAutoClaimInfo.basicClaimInfo.reasonforClaim =
        this.myFormClaimInitClaimActiveAccident.value.typeofclaimFormControl;
      this.submitAutoClaimInfo.basicClaimInfo.date =
        this.myFormClaimInitClaimActiveAccident.value.dateFormControl;
      this.submitAutoClaimInfo.basicClaimInfo.time =
        this.myFormClaimInitClaimActiveAccident.value.timeFormControl;
      this.submitAutoClaimInfo.basicClaimInfo.location =
        this.myFormClaimInitClaimActiveAccident.value.locationFormControl;
      this.submitAutoClaimInfo.basicClaimInfo.circumstances =
        this.myFormClaimInitClaimActiveAccident.value.circumstanceFormControl;
      this.submitAutoClaimInfo.basicClaimInfo.visibledamage =
        this.myFormClaimInitClaimActiveAccident.value.visibledamageFormControl;
      if (
        this.myFormClaimInitClaimActiveAccident.value
          .injuredpeopleFormControl == "Yes"
      ) {
        this.submitAutoClaimInfo.basicClaimInfo.anyoneElseInjured = true;
      } else if (
        this.myFormClaimInitClaimActiveAccident.value
          .injuredpeopleFormControl == "No"
      ) {
        this.submitAutoClaimInfo.basicClaimInfo.anyoneElseInjured = false;
      }
      this.submitAutoClaimInfo.files = [];
      this.submitAutoClaimInfo.files.push(this.crashfile);
      this.submitAutoClaimInfo.files.push(this.techvisitfile);
      this.submitAutoClaimInfo.files.push(this.greycardfile);

      const date: Date =
        this.myFormClaimInitClaimActiveAccident.value.dateFormControl;
      this.submitAutoClaimInfo.basicClaimInfo.date =
        this.datepipe.transform(date, "yyyy-MM-dd") || "";
    }

    sessionStorage.setItem(
      "AccidentInfo",
      JSON.stringify(this.submitAutoClaimInfo),
    );
  }
}
