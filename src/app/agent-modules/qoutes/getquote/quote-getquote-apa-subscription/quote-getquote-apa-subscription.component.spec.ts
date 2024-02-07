import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteApaSubscriptionComponent } from "./quote-getquote-apa-subscription.component";
import { UserService } from "&app/@core/services/user-service";
import { CustomerShareService, SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { NonlifequotecalcapaServiceService } from "&app/agent-modules/services/nonlifequotecalcapa-service.service";
import { DatePipe, CurrencyPipe } from "@angular/common";
import {
  MatDialogRef,
  MAT_DIALOG_DATA,
  MatDialogModule,
} from "@angular/material/dialog";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { DateAdapter } from "@angular/material/core";
import { RouterTestingModule } from "@angular/router/testing";

describe("QuoteGetquoteApaSubscriptionComponent", () => {
  let component: QuoteGetquoteApaSubscriptionComponent;
  let fixture: ComponentFixture<QuoteGetquoteApaSubscriptionComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteGetquoteApaSubscriptionComponent],
      providers: [
        DatePipe,
        NonlifequotecalcapaServiceService,
        CurrencyPipe,
        CustomerShareService,
        DateAdapter,
        UserService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [
        MatDialogModule,
        HttpClientTestingModule,
        RouterTestingModule,
        NoopAnimationsModule,
        ...TRANSLATE_MODULES,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteGetquoteApaSubscriptionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
