import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyApaPrsnlinfoComponent } from "./quote-mngquote-buy-apa-prsnlinfo.component";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { DatePipe } from "@angular/common";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { MAT_DATE_LOCALE, MatNativeDateModule } from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatDialogModule } from "@angular/material/dialog";
import { it } from "@faker-js/faker";

describe("QuoteMngquoteBuyApaPrsnlinfoComponent", () => {
  let component: QuoteMngquoteBuyApaPrsnlinfoComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyApaPrsnlinfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyApaPrsnlinfoComponent],
      providers: [DatePipe, { provide: MAT_DATE_LOCALE, useValue: "fr" }],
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
    fixture = TestBed.createComponent(QuoteMngquoteBuyApaPrsnlinfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
