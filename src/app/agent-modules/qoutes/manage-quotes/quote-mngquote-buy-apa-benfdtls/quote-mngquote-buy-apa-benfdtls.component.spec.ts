import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyApaBenfdtlsComponent } from "./quote-mngquote-buy-apa-benfdtls.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { CommonToasterService } from "&app/@core/services/toaster/common-toaster.service";

describe("QuoteMngquoteBuyApaBenfdtlsComponent", () => {
  let component: QuoteMngquoteBuyApaBenfdtlsComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyApaBenfdtlsComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyApaBenfdtlsComponent],
      providers: [
        QuoteBuyServiceService,
        CommonToasterService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyApaBenfdtlsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
