import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteSolidasViewquoteComponent } from "./quote-getquote-solidas-viewquote.component";
import { CustomerShareService } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { LifequotecalcServiceService } from "&app/agent-modules/services/lifequotecalc-service.service";
import {
  MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA,
  MatLegacyDialogModule as MatDialogModule,
  MatLegacyDialogRef as MatDialogRef,
} from "@angular/material/legacy-dialog";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { DatePipe } from "@angular/common";

describe("QuoteGetquoteSolidasViewquoteComponent", () => {
  let component: QuoteGetquoteSolidasViewquoteComponent;
  let fixture: ComponentFixture<QuoteGetquoteSolidasViewquoteComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteGetquoteSolidasViewquoteComponent],
      providers: [
        LifequotecalcServiceService,
        DatePipe,
        CustomerShareService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [
        MatDialogModule,
        HttpClientTestingModule,
        NoopAnimationsModule,
        ...TRANSLATE_MODULES,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteGetquoteSolidasViewquoteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
