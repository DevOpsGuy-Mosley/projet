import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyProtectaSummaryComponent } from "./quote-mngquote-buy-protecta-summary.component";
import { UserService } from "&app/@core/services/user-service";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";

import { MessageService } from "primeng/api";

import { HttpClientTestingModule } from "@angular/common/http/testing";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import {
  MatDialogRef,
  MAT_DIALOG_DATA,
  MatDialogModule,
} from "@angular/material/dialog";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { it } from "@faker-js/faker";

describe("QuoteMngquoteBuyProtectaSummaryComponent", () => {
  let component: QuoteMngquoteBuyProtectaSummaryComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyProtectaSummaryComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyProtectaSummaryComponent],
      providers: [
        QuoteBuyServiceService,
        QuoteServiceService,
        MessageService,
        UserService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [
        HttpClientTestingModule,
        NoopAnimationsModule,
        MatDialogModule,
        MatFormFieldModule,
        MatInputModule,
        ...TRANSLATE_MODULES,
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyProtectaSummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
