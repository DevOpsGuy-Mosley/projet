import { IDENTITY_DOCUMENTS, PERSONAL_TITLE } from "&app/@shares/constants";
import {
  CustomerReq,
  CustomerResp,
  CustomerDS,
} from "&app/agent-modules/models/CustomerDS";
import { DocType } from "&app/agent-modules/models/InfoServiceDS";
import { Files, Insured } from "&app/agent-modules/models/subscriptionDS";
import {
  AfterViewInit,
  Component,
  Input,
  TrackByFunction,
} from "@angular/core";
import { FormGroup } from "@angular/forms";
import { SelectValues } from "src/app/Model/authModelDS";

@Component({
  selector: "app-quote-mngquote-buy-prsnlinfo",
  templateUrl: "./quote-mngquote-buy-prsnlinfo.component.html",
  styleUrls: ["./quote-mngquote-buy-prsnlinfo.component.scss"],
})
export class QuoteMngquoteBuyPrsnlinfoComponent implements AfterViewInit {
  @Input() quoteManagerSteperForms: FormGroup;
  @Input() customerdetails: CustomerDS;

  customerReq: CustomerReq = {
    customerId: 0,
  };
  customerResp: CustomerResp;
  customerDS: CustomerDS;
  idfile: Files;
  insureddata: Insured = {
    identityDocumentCode: "",
    principal: false,
    sign: "",
    bloodPressure: "",
    weight: 0,
    height: 0,
    birthdate: "",
    email: "",
    phone: "",
    lastname: "",
    firstname: "",
    title: "",
    gender: "",
    identityDocumentNumber: "",
    healthResponses: [],
  };

  hideRequired = true;

  iddocRectofilename = "Sélectionnez le fichier";
  iddocVersofilename = "Sélectionnez le fichier";
  productcode: string;
  productcodeToNumber: number;

  identityDocuments = IDENTITY_DOCUMENTS;
  personalTitle = PERSONAL_TITLE;

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.productcode = sessionStorage.getItem("prodtcode") || "";
      this.productcodeToNumber = Number(this.productcode);
      this.initializeForm();
    }, 10000);
  }

  initializeForm() {
    this.quoteManagerSteperForms?.get("personalInfoForms")?.patchValue({
      title: this.customerdetails?.title ?? "",
      lastname: this.customerdetails?.lastName ?? "",
      firstname: this.customerdetails?.firstName ?? "",
    });
  }

  handleTitleTrackBy: TrackByFunction<SelectValues> = (index, value) =>
    value.value;

  onChange(event: Event, typeDoc: string) {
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

    this.idfile = tempfile;
    console.log("idfile", this.idfile);
    if (typeDoc === "verso") {
      this.iddocVersofilename = tempfile.name;
      this.quoteManagerSteperForms?.get("personalInfoForms")?.patchValue({
        iddocumentNameVerso: this.idfile,
      });
    } else if (typeDoc === "recto") {
      this.iddocRectofilename = tempfile.name;
      this.quoteManagerSteperForms?.get("personalInfoForms")?.patchValue({
        iddocumentNameRecto: this.idfile,
      });
    }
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

  onSubmitPersonelInfo() {
    const { personalInfoForms } = this.quoteManagerSteperForms.value;
    this.insureddata.title = personalInfoForms.titleFormControl;

    this.insureddata.lastname = personalInfoForms.lastnameFormControl;

    this.insureddata.firstname = personalInfoForms.firstnameFormControl;

    this.insureddata.gender = personalInfoForms.genderFormControl;

    this.insureddata.identityDocumentNumber =
      personalInfoForms.docnoFormControl;

    this.insureddata.birthdate = this.customerResp?.customerdetails?.dob;
  }
}
