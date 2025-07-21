import { ComponentFixture, TestBed } from "@angular/core/testing";
import { PuntualpayPaysummaryComponent } from "./puntualpay-paysummary.component";

import { TranslateModule } from "@ngx-translate/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { DateAdapter } from "@angular/material/core";
import { By } from "@angular/platform-browser";
import { MatSelectModule } from "@angular/material/select";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";

describe("PuntualpayPaysummaryComponent", () => {
  let component: PuntualpayPaysummaryComponent;
  let fixture: ComponentFixture<PuntualpayPaysummaryComponent>;
  let formBuilder: FormBuilder;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PuntualpayPaysummaryComponent],
      providers: [DateAdapter],
      imports: [
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatDatepickerModule,
        MatSelectModule,
        NoopAnimationsModule,
        TranslateModule.forRoot(),
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PuntualpayPaysummaryComponent);
    component = fixture.componentInstance;

    formBuilder = TestBed.inject(FormBuilder);
    component.fGpaySummary = formBuilder.group({
      txtOfferName: [""],
      numAmount: [""],
      numMembershipfee: [""],
      numOperatorfee: [""],
      numTotalpayAmount: [""],
      ddnPayMethod: ["", Validators.required],
      numPhoneNo: ["", Validators.required],
    });

    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should bind the FormGroup to the form element", () => {
    const formElement = fixture.debugElement.query(
      By.css("#fGpay-ummary-forms"),
    );

    expect(formElement).toBeTruthy();
    expect(component.fGpaySummary).toBeTruthy();
  });
});
