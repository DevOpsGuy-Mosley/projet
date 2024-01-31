import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuySummaryOthrsComponent } from "./quote-mngquote-buy-summary-othrs.component";
import { UserService } from "&app/@core/services/user-service";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";

describe("QuoteMngquoteBuySummaryOthrsComponent", () => {
  let component: QuoteMngquoteBuySummaryOthrsComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuySummaryOthrsComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuySummaryOthrsComponent],
      providers: [
        UserService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuySummaryOthrsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
