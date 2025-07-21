import { UserService } from "&app/@core/services/user-service";
import { getGender } from "&app/@core/utils/get-gender";
import { getIdCardType } from "&app/@core/utils/get-id-card-type";
import { UserModule } from "&app/@shares";
import { ProfilePolicyReq, ProfilePolicyResp } from "&app/agent-modules/models";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { DatePipe } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute } from "@angular/router";

@Component({
  selector: "app-policy-moto-view-stepper",
  templateUrl: "./policy-moto-view-stepper.component.html",
  styleUrls: ["./policy-moto-view-stepper.component.scss"],
})
export class PolicyMotoViewStepperComponent implements OnInit {
  agentDtls: UserModule;
  contractNumber: string;
  profilePolicyResp: ProfilePolicyResp;

  profilePolicyReq: ProfilePolicyReq = {
    agentemail: "",
    customerEmail: "",
    contractNumber: "",
  };
  managerViewMotoSteperForms: FormGroup;
  selectedIndex = 0;

  constructor(
    private agentpoliciesservice: AgentpoliciesServiceService,
    private userService: UserService,
    private route: ActivatedRoute,
    private fb: FormBuilder,
    public datepipe: DatePipe,
  ) {
    this.handleQuoteEtudeForms();
  }

  ngOnInit() {
    this.agentDtls = this.userService.getUserInfos();
    this.getQueryParams();
  }

  getQueryParams() {
    this.route.params.subscribe((params) => {
      const { contractNumber, email } = params;
      this.profilePolicyReq.contractNumber = contractNumber;
      this.contractNumber = contractNumber;
      this.profilePolicyReq.customerEmail = email;
    });

    this.getCustomerPolicy();
  }

  getCustomerPolicy() {
    this.profilePolicyReq.agentemail = this.agentDtls.nameid;
    this.agentpoliciesservice
      .CustomerPolicy(this.profilePolicyReq)
      .subscribe((data) => {
        this.profilePolicyResp = data;
        this.handleInitialeFormsValue();
      });
  }

  handleInitialeFormsValue() {
    const idcardtype =
      this.profilePolicyResp?.nonLifeMotorPolicies?.insured?.idCardType;

    const gender =
      this.profilePolicyResp?.nonLifeMotorPolicies?.insured?.gender;
    const dateOfEffect = this.datepipe.transform(
      this.profilePolicyResp?.nonLifeMotorPolicies?.dateOfEffect,
      "dd-MM-yyyy",
    );

    const dateEndEffect = this.datepipe.transform(
      this.profilePolicyResp?.nonLifeMotorPolicies?.dateEndEffect,
      "dd-MM-yyyy",
    );
    let guarantees;
    this.profilePolicyResp?.nonLifeMotorPolicies?.mandatoryGuarantes.forEach(
      (element) => {
        const guarantee = element.garantie;
        const k = guarantee.split(",");
        guarantees = k;
        this.managerViewMotoSteperForms.get("formContractInfo").patchValue({
          txtGuaranteestxtGuarantees: k,
        });
      },
    );

    this.managerViewMotoSteperForms.get("formContractInfo").patchValue({
      txtEffectiveDate: dateOfEffect,
      dateEndEffect: dateEndEffect,
      txtInsurer: "Allianz",
      txtFormulaAmount:
        this.profilePolicyResp?.nonLifeMotorPolicies?.totalPremiumTobePaid ??
        "",
      txtContractNumber:
        this.profilePolicyResp?.nonLifeMotorPolicies?.contractNumber ?? "",
      txtProductName:
        this.profilePolicyResp?.nonLifeMotorPolicies?.product?.label ?? "",
      txtOptionSubscribed:
        this.profilePolicyResp?.nonLifeMotorPolicies?.formula ?? "",
      txtDurationOfTheContract:
        this.profilePolicyResp?.nonLifeMotorPolicies?.durationOfContribution ??
        "",
      txtAssistanceFormula:
        this.profilePolicyResp?.nonLifeMotorPolicies?.formula ?? "",
      methodOfPaymentLabel:
        this.profilePolicyResp?.nonLifeMotorPolicies?.methodOfPayment?.label ??
        "",
      txtModel:
        this.profilePolicyResp?.nonLifeMotorPolicies?.annexe?.modele ?? "",
      marque:
        this.profilePolicyResp?.nonLifeMotorPolicies?.annexe?.marque ?? "",
    });

    this.managerViewMotoSteperForms.get("fgSubscriberInfo").patchValue({
      phoneFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.profile?.phone ?? "",
      emailFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.profile?.email ?? "",

      agencyFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.agent?.nameagent ?? "",
      bankaccidFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.profile?.accountNumber ??
        "",
      dobFormControl: this.datepipe.transform(
        this.profilePolicyResp?.nonLifeMotorPolicies?.profile?.birthdate ?? "",
        "dd-MM-yyyy",
      ),
      lastnameFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.profile?.lastname ?? "",
      firstnameFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.profile?.firstname ?? "",
      sexFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.profile?.gender ?? "",
    });

    this.managerViewMotoSteperForms.get("insuredInfoForms").patchValue({
      dobFormControl: this.datepipe.transform(
        this.profilePolicyResp?.nonLifeMotorPolicies?.insured.birthdate,
        "dd-MM-yyyy",
      ),
      banknameFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.bank?.label,
      lastnameFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.insured?.lastname,
      firstnameFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.insured?.firstname,
      sexFormControl: getGender(gender),
      idCardType: getIdCardType(idcardtype),
      idnumFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.insured?.idNumber,
      phoneFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.insured?.phone,
      emailFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.insured?.email,
      geoaddressFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.insured?.address,
      postaladdressFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.insured?.postalAddress,
      matrimonialFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.insured
          ?.matrimonialstatus,
      professionFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.insured?.profession,
      structureFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.insured?.employer,
      bankaccidFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.insured?.rib,
    });

    this.managerViewMotoSteperForms.get("sommaryMotoForms").patchValue({
      txtInsurer: "Allianz",
      txtContractNumber:
        this.profilePolicyResp?.nonLifeMotorPolicies?.contractNumber ?? "",
      txtProductName:
        this.profilePolicyResp?.nonLifeMotorPolicies?.product?.label ?? "",
      txtOptionSubscribed:
        this.profilePolicyResp?.nonLifeMotorPolicies?.formula ?? "",
      txtFormulaAmount:
        this.profilePolicyResp?.nonLifeMotorPolicies?.totalPremiumTobePaid ??
        "",
      txtEffectiveDate: dateOfEffect,
      dateEndEffect: dateEndEffect,
      txtDurationOfTheContract:
        this.profilePolicyResp?.nonLifeMotorPolicies?.durationOfContribution ??
        "",
      txtGuarantees: guarantees,
      txtAssistanceFormula:
        this.profilePolicyResp?.nonLifeMotorPolicies?.formula ?? "",
      methodOfPaymentLabel:
        this.profilePolicyResp?.nonLifeMotorPolicies?.methodOfPayment?.label ??
        "",
      txtModel:
        this.profilePolicyResp?.nonLifeMotorPolicies?.annexe?.modele ?? "",
      marque:
        this.profilePolicyResp?.nonLifeMotorPolicies?.annexe?.marque ?? "",

      lastnameFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.profile?.phone ?? "",
      firstnameFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.profile?.email ?? "",
      dobFormControl: this.datepipe.transform(
        this.profilePolicyResp?.nonLifeMotorPolicies?.profile?.birthdate ?? "",
        "dd-MM-yyyy",
      ),
      sexFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.profile?.gender ?? "",
      phoneFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.profile?.phone ?? "",
      emailFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.profile?.email ?? "",
      agencyFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.agent?.nameagent ?? "",
      bankaccidFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.profile?.accountNumber ??
        "",

      insuredLastnameFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.insured?.lastname ?? "",
      insuredFirstnameFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.insured?.firstname ?? "",
      insuredDobFormControl: this.datepipe.transform(
        this.profilePolicyResp?.nonLifeMotorPolicies?.insured.birthdate,
        "dd-MM-yyyy",
      ),
      insuredSexFormControl: getGender(gender),
      idCardType: getIdCardType(idcardtype),
      idnumFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.insured?.idNumber ?? "",
      insuredPhoneFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.insured?.phone ?? "",
      insuredEmailFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.insured?.email ?? "",
      geoaddressFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.insured?.address ?? "",
      matrimonialFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.insured
          ?.matrimonialstatus ?? "",
      professionFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.insured?.profession,
      structureFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.insured?.employer,
      banknameFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.bank?.label,
      insuredBankaccidFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.insured?.rib,
    });
  }

  handleQuoteEtudeForms() {
    this.managerViewMotoSteperForms = this.fb.group({
      formContractInfo: this.fb.group({
        txtInsurer: [""],
        txtContractNumber: [""],
        txtProductName: [""],
        txtOptionSubscribed: [""],
        txtFormulaAmount: [""],
        txtEffectiveDate: [""],
        dateEndEffect: [""],
        txtDurationOfTheContract: [""],
        txtGuarantees: [""],
        txtAssistanceFormula: [""],
        methodOfPaymentLabel: [""],
        txtModel: [""],
        marque: [""],
      }),

      fgSubscriberInfo: this.fb.group({
        lastnameFormControl: [""],
        firstnameFormControl: [""],
        dobFormControl: [""],
        sexFormControl: [""],
        phoneFormControl: [
          "",
          [Validators.required, Validators.pattern("[0-9]\\d{9}")],
        ],
        emailFormControl: ["", [Validators.required, Validators.email]],
        agencyFormControl: [""],
        bankaccidFormControl: [
          "",
          [Validators.required, Validators.pattern("[0-9]\\d{23}")],
        ],
      }),

      insuredInfoForms: this.fb.group({
        lastnameFormControl: [""],
        firstnameFormControl: [""],
        dobFormControl: [""],
        sexFormControl: [""],
        idCardType: [""],
        idnumFormControl: [""],
        phoneFormControl: [""],
        emailFormControl: [""],
        geoaddressFormControl: [""],
        matrimonialFormControl: [""],
        professionFormControl: [""],
        structureFormControl: [""],
        banknameFormControl: [""],
        bankaccidFormControl: [""],
      }),
      sommaryMotoForms: this.fb.group({
        txtInsurer: [""],
        txtContractNumber: [""],
        txtProductName: [""],
        txtOptionSubscribed: [""],
        txtFormulaAmount: [""],
        txtEffectiveDate: [""],
        dateEndEffect: [""],
        txtDurationOfTheContract: [""],
        txtGuarantees: [""],
        txtAssistanceFormula: [""],
        methodOfPaymentLabel: [""],
        txtModel: [""],
        marque: [""],

        lastnameFormControl: [""],
        firstnameFormControl: [""],
        dobFormControl: [""],
        sexFormControl: [""],
        phoneFormControl: [""],
        emailFormControl: [""],
        agencyFormControl: [""],
        bankaccidFormControl: [""],

        insuredLastnameFormControl: [""],
        insuredFirstnameFormControl: [""],
        insuredDobFormControl: [""],
        insuredSexFormControl: [""],
        idCardType: [""],
        idnumFormControl: [""],
        insuredPhoneFormControl: [""],
        insuredEmailFormControl: [""],
        geoaddressFormControl: [""],
        matrimonialFormControl: [""],
        professionFormControl: [""],
        structureFormControl: [""],
        banknameFormControl: [""],
        insuredBankaccidFormControl: [""],
      }),
    });
  }
}
