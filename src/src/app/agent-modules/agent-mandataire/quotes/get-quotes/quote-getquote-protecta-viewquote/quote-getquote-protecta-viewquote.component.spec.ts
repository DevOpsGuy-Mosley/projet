import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteProtectaViewquoteComponent } from "./quote-getquote-protecta-viewquote.component";
import { CustomerShareService } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { LifequotecalcprotServiceService } from "&app/agent-modules/services/lifequotecalcprot-service.service";
import { CurrencyPipe, DatePipe } from "@angular/common";

import { HttpClientTestingModule } from "@angular/common/http/testing";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import {
  MatDialogRef,
  MAT_DIALOG_DATA,
  MatDialogModule,
} from "@angular/material/dialog";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { it } from "@faker-js/faker";

describe("QuoteGetquoteProtectaViewquoteComponent", () => {
  let component: QuoteGetquoteProtectaViewquoteComponent;
  let fixture: ComponentFixture<QuoteGetquoteProtectaViewquoteComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteGetquoteProtectaViewquoteComponent],
      providers: [
        LifequotecalcprotServiceService,
        CurrencyPipe,
        CustomerShareService,
        DatePipe,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [
        MatDialogModule,
        MatFormFieldModule,
        MatInputModule,
        HttpClientTestingModule,
        NoopAnimationsModule,
        ...TRANSLATE_MODULES,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteGetquoteProtectaViewquoteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
