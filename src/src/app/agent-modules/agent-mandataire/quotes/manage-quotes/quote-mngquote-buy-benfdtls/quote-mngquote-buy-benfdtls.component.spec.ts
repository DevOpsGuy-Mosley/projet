import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyBenfdtlsComponent } from "./quote-mngquote-buy-benfdtls.component";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";

import { CommonToasterService } from "&app/@core/services/toaster/common-toaster.service";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { MAT_DATE_LOCALE, MatNativeDateModule } from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import {
  MatDialogRef,
  MAT_DIALOG_DATA,
  MatDialogModule,
} from "@angular/material/dialog";
import { it } from "@faker-js/faker";

describe("QuoteMngquoteBuyBenfdtlsComponent", () => {
  let component: QuoteMngquoteBuyBenfdtlsComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyBenfdtlsComponent>;

  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyBenfdtlsComponent],
      providers: [
        QuoteBuyServiceService,
        QuoteBuyServiceService,
        CommonToasterService,
        { provide: CommonToasterService, useValue: {} },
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
    fixture = TestBed.createComponent(QuoteMngquoteBuyBenfdtlsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
