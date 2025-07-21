import { ComponentFixture, TestBed } from "@angular/core/testing";

import { DlgCommonPaymentComponent } from "./dlg-common-payment.component";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { FormBuilder, FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { RouterTestingModule } from "@angular/router/testing";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { mockData } from "&app/@core/utils/mocks/dialog-mocks";
import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
} from "@ngx-translate/core";
import { PaymentMethodeViewComponent } from "&app/@shares/components/payment-methode-view/payment-methode-view.component";
import { MatChipsModule } from "@angular/material/chips";
import { FormateNumbeService } from "&app/@core/services/formte-number.service";
import { By } from "@angular/platform-browser";

describe("DlgCommonPaymentComponent", () => {
  let component: DlgCommonPaymentComponent;
  let fixture: ComponentFixture<DlgCommonPaymentComponent>;
  let matDialogRefSpy: jasmine.SpyObj<MatDialogRef<DlgCommonPaymentComponent>>;

  let fakeFormateNumbeService: jasmine.SpyObj<FormateNumbeService>;
  const NumberValue = 500;

  beforeEach(async () => {
    fakeFormateNumbeService = jasmine.createSpyObj("FormateNumbeService", {
      handleFormateCurrentNumber: NumberValue,
      handleFormateNumbert: NumberValue,
    });

    return await TestBed.configureTestingModule({
      declarations: [DlgCommonPaymentComponent, PaymentMethodeViewComponent],
      providers: [
        { provide: MatDialogRef, useValue: matDialogRefSpy },
        { provide: MAT_DIALOG_DATA, useValue: mockData },
        { provide: FormateNumbeService, useValue: fakeFormateNumbeService },
        FormBuilder,
      ],
      imports: [
        HttpClientTestingModule,
        MatFormFieldModule,
        MatInputModule,
        FormsModule,
        MatChipsModule,
        RouterTestingModule,
        ReactiveFormsModule,
        NoopAnimationsModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader, // Fake loader for testing
          },
        }),
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DlgCommonPaymentComponent);
    component = fixture.componentInstance;
    component.sycapaymentForms = TestBed.inject(FormBuilder).group({
      telephone: [""], // Mock form control setup
    });

    fixture.detectChanges();
    window.onbeforeunload = jasmine.createSpy();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should render payment form when `isPaymentFailed` and `ispaymentSucessfull` are false", () => {
    component.isPaymentFailed = false;
    component.ispaymentSucessfull = false;
    fixture.detectChanges();

    const formElement = fixture.debugElement.query(By.css("form"));
    expect(formElement).toBeTruthy(); // Check if the form is rendered
  });
});
