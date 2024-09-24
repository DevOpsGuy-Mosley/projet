import { ComponentFixture, TestBed } from "@angular/core/testing";

import { SommaryMotoViewComponent } from "./sommary-moto-view.component";
import {
  TranslateModule,
  TranslateLoader,
  TranslateFakeLoader,
} from "@ngx-translate/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { AngularSignaturePadModule } from "@almothafar/angular-signature-pad";
import { MatSelectModule } from "@angular/material/select";
import { MatInputModule } from "@angular/material/input";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { MatExpansionModule } from "@angular/material/expansion";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";

describe("SommaryMotoViewComponent", () => {
  let component: SommaryMotoViewComponent;
  let fixture: ComponentFixture<SommaryMotoViewComponent>;
  let formBuilder: FormBuilder;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SommaryMotoViewComponent],
      imports: [
        MatFormFieldModule,
        MatInputModule,
        ReactiveFormsModule,
        MatExpansionModule,
        AngularSignaturePadModule,
        NoopAnimationsModule,
        MatSelectModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader,
          },
        }),
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SommaryMotoViewComponent);
    component = fixture.componentInstance;
    formBuilder = TestBed.inject(FormBuilder);

    component.managerViewMotoSteperForms = formBuilder.group({
      sommaryMotoForms: formBuilder.group({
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
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
