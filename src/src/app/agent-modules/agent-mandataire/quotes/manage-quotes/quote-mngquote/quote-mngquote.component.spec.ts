import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteComponent } from "./quote-mngquote.component";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { MessageService } from "primeng/api";

import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

describe("QuoteMngquoteComponent", () => {
  let component: QuoteMngquoteComponent;
  let fixture: ComponentFixture<QuoteMngquoteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteComponent],
      providers: [
        MessageService,
        CustomerServiceService,
        QuoteServiceService,
        QuoteBuyServiceService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
