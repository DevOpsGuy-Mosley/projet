import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteSolidasStepperComponent } from "./quote-getquote-solidas-stepper.component";
import { CustomerShareService } from "&app/@shares";
import { LifequotecalcServiceService } from "&app/agent-modules/services/lifequotecalc-service.service";
import { CurrencyPipe, DatePipe } from "@angular/common";
import { TranslateModule } from "@ngx-translate/core";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";

import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogModule,
} from "@angular/material/dialog";
import { it } from "@faker-js/faker";

describe("QuoteGetquoteSolidasStepperComponent", () => {
  let component: QuoteGetquoteSolidasStepperComponent;
  let fixture: ComponentFixture<QuoteGetquoteSolidasStepperComponent>;
  const matDialogSpy = jasmine.createSpyObj("MatDialog", ["open", "close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteGetquoteSolidasStepperComponent],
      providers: [
        CurrencyPipe,
        DatePipe,
        LifequotecalcServiceService,
        CustomerShareService,
        { provide: MAT_DIALOG_DATA, useValue: {} },
        { provide: MatDialog, useValue: matDialogSpy },
      ],
      imports: [
        MatDialogModule,
        HttpClientTestingModule,
        NoopAnimationsModule,
        FormsModule,
        ReactiveFormsModule,
        TranslateModule.forRoot(),
      ],
      teardown: { destroyAfterEach: false },
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteGetquoteSolidasStepperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
