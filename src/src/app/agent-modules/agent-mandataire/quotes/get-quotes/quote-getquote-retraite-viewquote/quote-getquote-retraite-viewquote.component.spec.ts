import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteRetraiteViewquoteComponent } from "./quote-getquote-retraite-viewquote.component";
import { CustomerShareService } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { LifequotecalcServiceService } from "&app/agent-modules/services/lifequotecalc-service.service";
import { DatePipe, CurrencyPipe } from "@angular/common";
import { MessageService } from "primeng/api";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { MatLegacyDialogModule as MatDialogModule } from "@angular/material/legacy-dialog";
import { MatLegacyFormFieldModule as MatFormFieldModule } from "@angular/material/legacy-form-field";
import { MatLegacyInputModule as MatInputModule } from "@angular/material/legacy-input";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { RouterTestingModule } from "@angular/router/testing";

describe("QuoteGetquoteRetraiteViewquoteComponent", () => {
  let component: QuoteGetquoteRetraiteViewquoteComponent;
  let fixture: ComponentFixture<QuoteGetquoteRetraiteViewquoteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteGetquoteRetraiteViewquoteComponent],
      providers: [
        DatePipe,
        LifequotecalcServiceService,
        CurrencyPipe,
        CustomerShareService,
        MessageService,
      ],
      imports: [
        MatDialogModule,
        MatFormFieldModule,
        MatInputModule,
        HttpClientTestingModule,
        NoopAnimationsModule,
        RouterTestingModule,
        ...TRANSLATE_MODULES,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteGetquoteRetraiteViewquoteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
