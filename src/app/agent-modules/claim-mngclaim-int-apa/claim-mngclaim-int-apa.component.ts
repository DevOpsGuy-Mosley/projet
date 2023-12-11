import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormControl, Validators } from "@angular/forms";
import { MessageService } from "primeng/api";
import {
  DocType,
  Files,
  SubmitAPAClaimInfo,
  SubmitClaimInfoResp,
} from "../models/InfoServiceDS";
import { InfoserviceServiceService } from "../services/infoservice-service.service";

@Component({
  selector: "app-claim-mngclaim-int-apa",
  templateUrl: "./claim-mngclaim-int-apa.component.html",
  styleUrls: ["./claim-mngclaim-int-apa.component.scss"],
  providers: [MessageService],
})
export class ClaimMngclaimIntApaComponent implements OnInit {
  idinsured = "Sélectionnez le fichier";
  idinsuredfile: Files;
  hideRequired = true;
  death: string;
  file: Files[] = [
    {
      content: "",
      doctype: 0,
      name: "",
    },
  ];
  submitAPAClaimInfo: SubmitAPAClaimInfo = {
    customerID: 0,
    customerEmailID: "",
    customerComments: "",
    policyNo: "",
    policyProductName: "",
    firstName: "",
    lastName: "",
    reasonforClaim: "",
    dateIAD: "",
    location: "",
    time: "",
    date: "",
    typeofdamage: "",
    circumstances: "",
    declarantname: "",
    declarantcontact: "",
    declarantsemail: "",
    relationship: "",
    sLACategory: 0,
    productName: 0,
    claimType: 10,
    files: this.file,
  };
  submitClaimInfoResp: SubmitClaimInfoResp;

  myFormAPAClaim = this.formBuilder.group({
    policynoFormControl: new FormControl(""),
    lastnameFormControl: new FormControl(""),
    firstnameFormControl: new FormControl(""),
    accdntFormControl: new FormControl(""),
    dateFormControl: new FormControl(""),
    timeFormControl: new FormControl(""),
    locationFormControl: new FormControl(""),
    damagesFormControl: new FormControl(""),
    circumstancesFormControl: new FormControl(""),
    declarantFormControl: new FormControl(""),
    contFormControl: new FormControl(""),
    emailFormControl: new FormControl(""),
    relationFormControl: new FormControl(""),
    uploadfileFormControl: new FormControl(""),
  });

  constructor(
    private formBuilder: FormBuilder,
    private infoservice: InfoserviceServiceService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.myFormAPAClaim
      .get("policynoFormControl")
      ?.setValidators([Validators.required]);
    this.myFormAPAClaim
      .get("lastnameFormControl")
      ?.setValidators([Validators.required]);
    this.myFormAPAClaim
      .get("firstnameFormControl")
      ?.setValidators([Validators.required]);
    this.myFormAPAClaim
      .get("accdntFormControl")
      ?.setValidators([Validators.required]);
    this.myFormAPAClaim
      .get("dateFormControl")
      ?.setValidators([Validators.required]);
    this.myFormAPAClaim
      .get("timeFormControl")
      ?.setValidators([Validators.required]);
    this.myFormAPAClaim
      .get("locationFormControl")
      ?.setValidators([Validators.required]);
    this.myFormAPAClaim
      .get("damagesFormControl")
      ?.setValidators([Validators.required]);
    this.myFormAPAClaim
      .get("circumstancesFormControl")
      ?.setValidators([Validators.required]);
    this.myFormAPAClaim
      .get("uploadfileFormControl")
      ?.setValidators([Validators.required]);
    this.myFormAPAClaim.updateValueAndValidity();

    this.myFormAPAClaim.patchValue({
      dateFormControl: this.formatDate(),
      policynoFormControl: sessionStorage.getItem("contno") || "",
      firstnameFormControl: sessionStorage.getItem("fstnam") || "",
      lastnameFormControl: sessionStorage.getItem("lstnam") || "",
    });
  }

  formatDate() {
    const d = new Date();
    let month = "" + (d.getMonth() + 1);
    let day = "" + d.getDate();
    const year = d.getFullYear();

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;
    const dateonly = [year, month, day].join("-");

    return dateonly;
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
    this.idinsuredfile = tempfile;
    this.idinsured = tempfile.name;
    console.log(this.idinsuredfile);
  }

  getFileType(type: string) {
    if (type === "CSV" || type === "XLS") {
      return DocType.XLS;
    }
    if (type === "XLSX") {
      return DocType.XLSX;
    }
    if (type === "PDF") {
      return DocType.PDF;
    }
    if (type === "JPG") {
      return DocType.JPG;
    }
    if (type === "PNG") {
      return DocType.PNG;
    }
    return 0;
  }

  onNatureChange(value: string) {
    this.death = value;
    if (
      this.death === "Corporal injuries" ||
      this.death === "Permanent and Total Disability"
    ) {
      this.myFormAPAClaim
        .get("declarantFormControl")
        ?.removeValidators([Validators.required]);
      this.myFormAPAClaim.get("declarantFormControl")?.updateValueAndValidity();

      this.myFormAPAClaim
        .get("contFormControl")
        ?.removeValidators([Validators.required]);
      this.myFormAPAClaim.get("contFormControl")?.updateValueAndValidity();

      this.myFormAPAClaim
        .get("contFormControl")
        ?.removeValidators([Validators.required]);
      this.myFormAPAClaim.get("contFormControl")?.updateValueAndValidity();

      this.myFormAPAClaim
        .get("relationFormControl")
        ?.removeValidators([Validators.required]);
      this.myFormAPAClaim.get("relationFormControl")?.updateValueAndValidity();

      this.myFormAPAClaim.updateValueAndValidity();
    } else if (this.death === "Death") {
      this.myFormAPAClaim
        .get("declarantFormControl")
        ?.setValidators([Validators.required]);
      this.myFormAPAClaim.get("declarantFormControl")?.updateValueAndValidity();

      this.myFormAPAClaim
        .get("contFormControl")
        ?.setValidators([Validators.required]);
      this.myFormAPAClaim.get("contFormControl")?.updateValueAndValidity();

      this.myFormAPAClaim
        .get("contFormControl")
        ?.setValidators([Validators.required]);
      this.myFormAPAClaim.get("contFormControl")?.updateValueAndValidity();

      this.myFormAPAClaim
        .get("relationFormControl")
        ?.setValidators([Validators.required]);
      this.myFormAPAClaim.get("relationFormControl")?.updateValueAndValidity();

      this.myFormAPAClaim.updateValueAndValidity();
    }
  }

  async btnSubmit() {
    if (this.myFormAPAClaim.valid) {
      (this.submitAPAClaimInfo.policyNo =
        this.myFormAPAClaim.value.policynoFormControl),
        (this.submitAPAClaimInfo.lastName =
          this.myFormAPAClaim.value.lastnameFormControl),
        (this.submitAPAClaimInfo.firstName =
          this.myFormAPAClaim.value.firstnameFormControl),
        // this.submitAPAClaimInfo.=this.myFormAPAClaim.value.accdntFormControl,
        (this.submitAPAClaimInfo.date =
          this.myFormAPAClaim.value.dateFormControl),
        (this.submitAPAClaimInfo.time =
          this.myFormAPAClaim.value.timeFormControl),
        (this.submitAPAClaimInfo.location =
          this.myFormAPAClaim.value.locationFormControl),
        (this.submitAPAClaimInfo.typeofdamage =
          this.myFormAPAClaim.value.damagesFormControl),
        (this.submitAPAClaimInfo.circumstances =
          this.myFormAPAClaim.value.circumstancesFormControl),
        (this.submitAPAClaimInfo.declarantname =
          this.myFormAPAClaim.value.declarantFormControl),
        (this.submitAPAClaimInfo.declarantcontact =
          this.myFormAPAClaim.value.contFormControl),
        (this.submitAPAClaimInfo.declarantsemail =
          this.myFormAPAClaim.value.emailFormControl),
        (this.submitAPAClaimInfo.relationship =
          this.myFormAPAClaim.value.relationFormControl),
        (this.submitAPAClaimInfo.files = []);
      this.submitAPAClaimInfo.files.push(this.idinsuredfile);

      console.log(JSON.stringify(this.submitAPAClaimInfo));
      await this.infoservice
        .ApaClaimSubmit(this.submitAPAClaimInfo)
        .subscribe(async (data) => {
          this.submitClaimInfoResp = data;
          if (this.submitClaimInfoResp.apiStatus) {
            this.showTopCenter(
              "success",
              "Success",
              "Claim Submitted Successfully"
            );
          }
          console.log(this.submitClaimInfoResp);
        });
    }
  }
  showTopCenter(severity = "success", summary: string, detail: string) {
    this.messageService.add({
      key: "tc",
      severity: severity,
      summary: summary,
      detail: detail,
      life: 3000,
    });
  }
  clear() {
    this.messageService.clear();
  }
}
