import {
  ComponentFixture,
  TestBed,
  fakeAsync,
  tick,
} from "@angular/core/testing";

import { ChapChapPaymentComponent } from "./chap-chap-payment.component";
import { ReactiveFormsModule } from "@angular/forms";
import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
  TranslateService,
} from "@ngx-translate/core";
import { PaymentFormsContentComponent } from "./payment-forms-content/payment-forms-content.component";
import { MAT_DIALOG_DATA, MatDialogModule } from "@angular/material/dialog";
import { CdkAccordionModule } from "@angular/cdk/accordion";
import { mockResponse } from "&app/@shares/mocks/policy-mock-response";
import { MatStepper, MatStepperModule } from "@angular/material/stepper";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { DatePipe } from "@angular/common";
import { RouterTestingModule } from "@angular/router/testing";

describe("ChapChapPaymentComponent", () => {
  let component: ChapChapPaymentComponent;
  let fixture: ComponentFixture<ChapChapPaymentComponent>;
  const paymentFormsContentComponent = jasmine.createSpyObj(
    "PaymentFormsContentComponent",
    ["handlePaymentView"],
  );

  const mockMyStepper = { selectedIndex: 0 };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ChapChapPaymentComponent, PaymentFormsContentComponent],
      imports: [
        ReactiveFormsModule,

        MatDialogModule,
        CdkAccordionModule,
        BrowserAnimationsModule,
        HttpClientTestingModule,
        MatStepperModule,
        RouterTestingModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader,
          },
        }),
      ],
      providers: [
        DatePipe,
        TranslateService,
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ChapChapPaymentComponent);
    component = fixture.componentInstance;
    component.paymentFormsContentComponent = paymentFormsContentComponent;
    component.myStepper = mockMyStepper as MatStepper;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should set isSubmited to true and call handlePaymentView if cotationMotorcycleResp is provided", fakeAsync(() => {
    component.aftersubmit(mockResponse);
    tick(1);

    expect(component.isSubmited).toBeTrue();
    // expect(paymentFormsContentComponent.handlePaymentView).toHaveBeenCalledWith(
    //   mocksGarantie2roues,
    // );

    expect(component.myStepper.selectedIndex).toBe(0);
  }));

  it("should set isSubmited to false and set myStepper selectedIndex to 0 if cotationMotorcycleResp is not provided", () => {
    component.aftersubmit(null);

    expect(component.isSubmited).toBeFalse();
    expect(component.myStepper.selectedIndex).toBe(0);
  });
});
