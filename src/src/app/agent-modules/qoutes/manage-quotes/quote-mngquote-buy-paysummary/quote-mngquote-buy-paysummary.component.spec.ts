import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyPaysummaryComponent } from "./quote-mngquote-buy-paysummary.component";
import { DatePipeTransformService } from "&app/@core/services/datePipe-transform-service";
import { UserService } from "&app/@core/services/user-service";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";

import { HttpClientTestingModule } from "@angular/common/http/testing";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { DatePipe } from "@angular/common";
import { DateAdapter } from "@angular/material/core";
import {
  MatDialogRef,
  MAT_DIALOG_DATA,
  MatDialogModule,
} from "@angular/material/dialog";
import { it } from "@faker-js/faker";

describe("QuoteMngquoteBuyPaysummaryComponent", () => {
  let component: QuoteMngquoteBuyPaysummaryComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyPaysummaryComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyPaysummaryComponent],
      providers: [
        QuoteServiceService,
        QuoteBuyServiceService,
        CustomerServiceService,
        DatePipeTransformService,
        UserService,
        DatePipe,
        DateAdapter,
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
    fixture = TestBed.createComponent(QuoteMngquoteBuyPaysummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
