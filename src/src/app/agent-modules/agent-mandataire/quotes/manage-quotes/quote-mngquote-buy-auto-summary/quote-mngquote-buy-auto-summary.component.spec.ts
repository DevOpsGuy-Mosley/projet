import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyAutoSummaryComponent } from "./quote-mngquote-buy-auto-summary.component";
import { UserService } from "&app/@core/services/user-service";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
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

describe("QuoteMngquoteBuyAutoSummaryComponent", () => {
  let component: QuoteMngquoteBuyAutoSummaryComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyAutoSummaryComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyAutoSummaryComponent],
      providers: [
        QuoteBuyServiceService,
        UserService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
        { provide: MAT_DATE_LOCALE, useValue: "fr" },
      ],
      imports: [
        MatDialogModule,
        HttpClientTestingModule,
        MatDatepickerModule,
        MatNativeDateModule,
        NoopAnimationsModule,
        ...TRANSLATE_MODULES,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyAutoSummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
