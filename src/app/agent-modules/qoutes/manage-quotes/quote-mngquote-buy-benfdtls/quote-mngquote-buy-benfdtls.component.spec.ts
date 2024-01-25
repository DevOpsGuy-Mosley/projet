import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyBenfdtlsComponent } from "./quote-mngquote-buy-benfdtls.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { CommonToasterService } from "&app/@core/services/toaster/common-toaster.service";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";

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
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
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
