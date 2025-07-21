import { ComponentFixture, TestBed } from "@angular/core/testing";
import { InsuredInfoFormsComponent } from "./insured-info-forms.component";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { FormBuilder, ReactiveFormsModule } from "@angular/forms";
import {
  TranslateModule,
  TranslateLoader,
  TranslateFakeLoader,
} from "@ngx-translate/core";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";

describe("InsuredInfoFormsComponent", () => {
  let component: InsuredInfoFormsComponent;
  let fixture: ComponentFixture<InsuredInfoFormsComponent>;
  let formBuilder: FormBuilder;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [InsuredInfoFormsComponent],
      imports: [
        MatFormFieldModule,
        MatInputModule,
        ReactiveFormsModule,
        NoopAnimationsModule,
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
    fixture = TestBed.createComponent(InsuredInfoFormsComponent);
    component = fixture.componentInstance;
    formBuilder = TestBed.inject(FormBuilder);

    component.managerViewMotoSteperForms = formBuilder.group({
      insuredInfoForms: formBuilder.group({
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
    });

    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
