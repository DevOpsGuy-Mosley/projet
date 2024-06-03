import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuySummaryOthrsComponent } from "./quote-mngquote-buy-summary-othrs.component";
import { UserService } from "&app/@core/services/user-service";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import {
  MatLegacyDialogRef as MatDialogRef,
  MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA,
  MatLegacyDialogModule as MatDialogModule,
} from "@angular/material/legacy-dialog";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";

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
      imports: [
        MatDialogModule,
        HttpClientTestingModule,
        NoopAnimationsModule,
        ...TRANSLATE_MODULES,
      ],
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
