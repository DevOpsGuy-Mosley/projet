import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyApaContdtlsComponent } from "./quote-mngquote-buy-apa-contdtls.component";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { CurrencyPipe } from "@angular/common";
import {
  MatLegacyDialogRef as MatDialogRef,
  MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA,
  MatLegacyDialogModule as MatDialogModule,
} from "@angular/material/legacy-dialog";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { MAT_DATE_LOCALE, MatNativeDateModule } from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";

describe("QuoteMngquoteBuyApaContdtlsComponent", () => {
  let component: QuoteMngquoteBuyApaContdtlsComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyApaContdtlsComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyApaContdtlsComponent],
      providers: [
        QuoteServiceService,
        CurrencyPipe,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
        { provide: MAT_DATE_LOCALE, useValue: "fr" },
      ],
      imports: [
        MatDialogModule,
        HttpClientTestingModule,
        NoopAnimationsModule,
        MatDatepickerModule,
        MatNativeDateModule,
        ...TRANSLATE_MODULES,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyApaContdtlsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
