import { ComponentFixture, TestBed } from "@angular/core/testing";

import { AutoChapChapPaymentFormsComponent } from "./auto-chap-chap-payment-forms.component";
import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
} from "@ngx-translate/core";
import { By } from "@angular/platform-browser";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { Energy } from "&app/agent-modules/models/commonDS";
import {
  AutoChapChapFormulas,
  ChapChapAutoType,
} from "../../models/chap-chap-auto.modules";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";

describe("AutoChapChapPaymentFormsComponent", () => {
  let component: AutoChapChapPaymentFormsComponent;
  let fixture: ComponentFixture<AutoChapChapPaymentFormsComponent>;
  let formBuilder: FormBuilder;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        AutoChapChapPaymentFormsComponent,
        ReactiveFormsModule,
        MatFormFieldModule,
        BrowserAnimationsModule,
        MatInputModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader,
          },
        }),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(AutoChapChapPaymentFormsComponent);
    component = fixture.componentInstance;
    formBuilder = TestBed.inject(FormBuilder);

    component.subscriptionChapChapForms = formBuilder.group({
      subscriptionForms: formBuilder.group({
        energy: [Energy.DEFAULT, Validators.required],
        fiscalPower: ["", Validators.required],
        numberSeats: [0, Validators.required],
        dateFirstCirculation: [new Date(), Validators.required],
        formulas: [AutoChapChapFormulas.DEFAULT, Validators.required],
        contractDuration: ["", Validators.required],
        autoChapChapType: [ChapChapAutoType.CAT401, Validators.required],
        newValue: ["", Validators.required],
        marketValue: ["", Validators.required],
      }),
    });

    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should render the auto chap chap title", () => {
    const fieldElement = fixture.nativeElement as HTMLElement;
    const titleEl = fixture.debugElement.query(By.css("#title"));
    const titleContent = fieldElement.querySelector("h5[id=title");
    expect(titleEl).toBeTruthy();
    expect(titleEl.nativeElement.classList).toContain("title");
    expect(titleContent.textContent).toContain("information_be_provided");
  });
});
