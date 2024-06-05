import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyAutoOwnerinfoComponent } from "./quote-mngquote-buy-auto-ownerinfo.component";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { NO_ERRORS_SCHEMA } from "@angular/core";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { MAT_DATE_LOCALE, MatNativeDateModule } from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatDialogModule } from "@angular/material/dialog";
import { it } from "@faker-js/faker";

describe("QuoteMngquoteBuyAutoOwnerinfoComponent", () => {
  let component: QuoteMngquoteBuyAutoOwnerinfoComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyAutoOwnerinfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyAutoOwnerinfoComponent],
      imports: [
        MatDialogModule,
        HttpClientTestingModule,
        MatDatepickerModule,
        MatNativeDateModule,
        NoopAnimationsModule,
        ...TRANSLATE_MODULES,
      ],
      providers: [{ provide: MAT_DATE_LOCALE, useValue: "fr" }],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyAutoOwnerinfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
