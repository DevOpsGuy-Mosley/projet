import { ComponentFixture, TestBed } from "@angular/core/testing";

import { CstmzoneCustomerdtlsAddcustComponent } from "./cstmzone-customerdtls-addcust.component";
import { UserService } from "&app/@core/services/user-service";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { CountriesService } from "&app/agent-modules/services/countries.service";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { EmailValidatorsService } from "&app/agent-modules/services/email-validators.service";
import { ProductsService } from "&app/agent-modules/services/products.service";
import { DatePipe } from "@angular/common";
import {
  MatDialogRef,
  MAT_DIALOG_DATA,
  MatDialogModule,
} from "@angular/material/dialog";
import { TranslateModule } from "@ngx-translate/core";
import { By } from "@angular/platform-browser";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MAT_DATE_FORMATS, MatNativeDateModule } from "@angular/material/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { MatSelectModule } from "@angular/material/select";

export const MY_DATE_FORMATS = {
  parse: {
    dateInput: "LL",
  },
  display: {
    dateInput: "YYYY-MM-DD",
    monthYearLabel: "MMM YYYY",
    dateA11yLabel: "LL",
    monthYearA11yLabel: "MMMM YYYY",
  },
};

describe("CstmzoneCustomerdtlsAddcustComponent", () => {
  let component: CstmzoneCustomerdtlsAddcustComponent;
  let fixture: ComponentFixture<CstmzoneCustomerdtlsAddcustComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CstmzoneCustomerdtlsAddcustComponent],
      providers: [
        DatePipe,
        UserService,
        ProductsService,
        CountriesService,
        CustomerServiceService,
        ValidateDateOfBirthService,
        EmailValidatorsService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
        { provide: MAT_DATE_FORMATS, useValue: MY_DATE_FORMATS },
      ],
      imports: [
        ReactiveFormsModule,
        HttpClientTestingModule,
        FormsModule,
        MatDatepickerModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatDialogModule,
        MatNativeDateModule,
        NoopAnimationsModule,
        TranslateModule.forRoot(),
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CstmzoneCustomerdtlsAddcustComponent);
    component = fixture.componentInstance;

    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  describe("Should  have forms", () => {
    it("should bind the formGroup", () => {
      const debugFormElement = fixture.debugElement.query(By.css("form"));
      const formElement = debugFormElement.nativeElement;
      expect(formElement).toBeTruthy();
    });
  });
});
