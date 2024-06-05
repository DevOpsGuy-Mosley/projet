import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyMedicdtlsComponent } from "./quote-mngquote-buy-medicdtls.component";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { MAT_DATE_LOCALE, MatNativeDateModule } from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatDialogModule } from "@angular/material/dialog";
import { it } from "@faker-js/faker";

describe("QuoteMngquoteBuyMedicdtlsComponent", () => {
  let component: QuoteMngquoteBuyMedicdtlsComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyMedicdtlsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyMedicdtlsComponent],
      providers: [
        QuoteBuyServiceService,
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
    fixture = TestBed.createComponent(QuoteMngquoteBuyMedicdtlsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
