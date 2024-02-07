import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyAutoPaysummaryComponent } from "./quote-mngquote-buy-auto-paysummary.component";
import { DatePipeTransformService } from "&app/@core/services/datePipe-transform-service";
import { UserService } from "&app/@core/services/user-service";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { CurrencyPipe, DatePipe } from "@angular/common";
import {
  MatDialogRef,
  MAT_DIALOG_DATA,
  MatDialogModule,
} from "@angular/material/dialog";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { DateAdapter } from "@angular/material/core";

describe("QuoteMngquoteBuyAutoPaysummaryComponent", () => {
  let component: QuoteMngquoteBuyAutoPaysummaryComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyAutoPaysummaryComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyAutoPaysummaryComponent],
      providers: [
        QuoteBuyServiceService,
        QuoteServiceService,
        CurrencyPipe,
        UserService,
        DatePipe,
        DateAdapter,
        DatePipeTransformService,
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
    fixture = TestBed.createComponent(QuoteMngquoteBuyAutoPaysummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
