import { CommonToasterService } from "&app/@core/services/toaster/common-toaster.service";
import { SignaturePadStandAloneComponent } from "&app/@shares/components/signature-pad/SignaturePadStandAloneComponent";
import { OcrDataVehicle } from "&app/@shares/models/ocr.model";
import {
  ClaimTypes,
  ProductName,
  SubmitAutoClaimInfo,
} from "&app/agent-modules/models/InfoServiceDS";
import { PartnerCustomerProfile } from "&app/partners/sgci/modules/auth.module";
import {
  ClaimRelTyp,
  SLAMasterCategoryType,
} from "&app/partners/sgci/modules/insurance-claim";
import { InsuranceClaimService } from "&app/partners/sgci/services/insurance-claim/insurance-claim.service";
import { SgciAuthService } from "&app/partners/sgci/services/sgci-auth/sgci-auth.service";
import { CommonModule } from "@angular/common";
import { AfterViewInit, Component, Input, ViewChild } from "@angular/core";
import { FormGroup, FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatStepperModule } from "@angular/material/stepper";
import { Router } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { ToastrModule } from "ngx-toastr";

@Component({
  selector: "app-insured-info-form",
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    TranslateModule,
    CommonModule,

    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCheckboxModule,
    MatStepperModule,
    SignaturePadStandAloneComponent,
    ToastrModule,
  ],
  templateUrl: "./insured-info-form.component.html",
  styleUrl: "./insured-info-form.component.scss",
})
export class InsuredInfoFormComponent implements AfterViewInit {
  @Input() insuranceClaimForms: FormGroup;
  @Input() ocrDataVehicleRegistrationDoc: OcrDataVehicle;

  partnerCustomerProfile: PartnerCustomerProfile;

  @ViewChild("signature")
  signaturePad: SignaturePadStandAloneComponent;

  sign = false;
  signValue = "";

  signaturePadOptions = {
    canvasBackground: "#fff",
    canvasHeight: 400,
    canvasWidth: 500,
  };

  constructor(
    private insuranceClaimService: InsuranceClaimService,
    private sgciAuthService: SgciAuthService,
    private commonToasterService: CommonToasterService,
    private router: Router,
  ) {}

  ngAfterViewInit() {
    this.partnerCustomerProfile =
      this.sgciAuthService.getPartnerCustomerProfile();
  }

  get insuredFullnameErrors() {
    const field = this.insuranceClaimForms
      ?.get("insuredInfoForm")
      ?.get("insuredFullname");
    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }
    return undefined;
  }

  get whatsappPhoneNoErrors() {
    const field = this.insuranceClaimForms
      ?.get("insuredInfoForm")
      ?.get("whatsappPhoneNo");
    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }
    return undefined;
  }

  get emailErrors(): string | undefined {
    const emailField = this.insuranceClaimForms?.get("insuredInfoForm.email");

    if (!emailField || !(emailField.touched || emailField.dirty)) {
      return undefined;
    }

    const { errors } = emailField;

    if (!errors) return undefined;

    if (errors["required"]) return "email_required";
    if (errors["email"]) return "emailvalide_warning";

    return undefined;
  }

  signPadDraw() {
    this.sign = true;
  }

  drawComplete(data: MouseEvent | Touch) {
    const quality = 0.9;
    const imageType = "image/jpeg";
    if (data) {
      this.signValue = this.signaturePad?.toDataURL(imageType, quality);
    } else {
      this.signValue = "";
    }
    this.insuranceClaimForms.get("insuredInfoForm").patchValue({
      sign: this.signValue,
    });
  }

  btnClearSign() {
    this.signaturePad.clear();
    this.sign = false;
  }

  onSubmit() {
    const formData = this.insuranceClaimForms.value;
    console.log("formData", formData);

    const claimRequestData = this.formatToClaimRequestData();

    this.insuranceClaimService.postClaimRequest(claimRequestData).subscribe({
      next: (response) => {
        console.log("respone", response);

        this.handleclaimRequestSuccess();
        this.router.navigate(["/Partners/SGCI/Auto"]);
      },
      error: () => {
        this.handleclaimRequestSuccess();
        this.router.navigate(["/Partners/SGCI/Auto"]);
      },
    });
  }

  handleclaimRequestSuccess() {
    this.commonToasterService.showToast({
      messageKey: "message_claim_request_success",
      title: "Succès ! ✓",
      type: "success",
    });
  }
  handleclaimRequestErrors() {
    this.commonToasterService.showToast({
      messageKey: "message_claim_request_errors",
      title: "Erreur ! ",
      type: "warning",
    });
  }

  formatToClaimRequestData(): SubmitAutoClaimInfo {
    const { insuredInfoForm, contractInfoForm, damageForm } =
      this.insuranceClaimForms.value;
    console.log("formData", insuredInfoForm);

    const filesData = [
      contractInfoForm.vehicleRegistrationDoc,
      damageForm.uploadDrivingLicence,
      damageForm.uploadDamagePhoto,
      damageForm.uploadVehicleInspection,
      damageForm.uploadInsuranceCertificate,
    ];

    const basicAutoClaimInfo = {
      Registration: this.ocrDataVehicleRegistrationDoc?.regCertRegNumber ?? "",
      Age: "",
      Vehiclebrand: "",
      Formula: contractInfoForm.formulas,
      Licensenumber: this.ocrDataVehicleRegistrationDoc?.documentNumber ?? "",
      ConductName: insuredInfoForm.insuredFullname,
      Category: "",
      AddressResidence:
        this.ocrDataVehicleRegistrationDoc?.issuingStateName ?? "",
      TypeAccident: "",
      date: contractInfoForm.claimDateTime,
      Time: "",
      Location: "",
      Circumstances: contractInfoForm.lossCircumstances,
      visibledamage: contractInfoForm.visibleDamage,
      AnyoneElseInjured: damageForm.hasAnyoneHurt === "OUI",
      InjuredDetailsList: [
        {
          Name: "",
          PhoneNumber: insuredInfoForm.whatsappPhoneNo,
        },
      ],
      FirstName: insuredInfoForm.insuredFullname,
      LastName: insuredInfoForm.insuredFullname,
      ReasonforClaim: "",
      Agency: insuredInfoForm.policeStationName,
      DateIAD: "",
      BankAccountNumber: "",
    };

    const declarentPersonalInfo = {
      FirstName: insuredInfoForm.insuredFullname,
      LastName: insuredInfoForm.insuredFullname,
      RelationwithInsured: "",
      Phone: insuredInfoForm.whatsappPhoneNo,
      EmailId: insuredInfoForm.EmailId,
    };

    const claimRequestData = {
      PolicyNotfromDiapazon: true,
      CustomerID: 25408,
      CustomerEmailID: this.partnerCustomerProfile?.emailclient,
      InsuredEmailID: insuredInfoForm.email,
      InsuredPhone: insuredInfoForm.whatsappPhoneNo,
      CustomerComments: "",
      PolicyNo: contractInfoForm.contractNo,
      PolicyProductName: contractInfoForm.claimType,
      RelationType: ClaimRelTyp.Self,
      ReltionshipCode: "",
      ClaimType: ClaimTypes.AutoClaim,
      productName: ProductName.AZAssuranceAuto,
      files: filesData,
      SLACategory: SLAMasterCategoryType.AUTO,
      basicClaimInfo: basicAutoClaimInfo,
      declarentPersonalInfo: declarentPersonalInfo,
    };

    console.log("claimRequestData", claimRequestData);

    return claimRequestData as unknown as SubmitAutoClaimInfo;
  }
}
