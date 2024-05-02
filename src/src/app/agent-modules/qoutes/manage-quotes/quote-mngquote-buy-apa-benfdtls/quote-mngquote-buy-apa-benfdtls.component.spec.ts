import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyApaBenfdtlsComponent } from "./quote-mngquote-buy-apa-benfdtls.component";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import {
  MatDialogRef,
  MAT_DIALOG_DATA,
  MatDialogModule,
} from "@angular/material/dialog";
import { CommonToasterService } from "&app/@core/services/toaster/common-toaster.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";

describe("QuoteMngquoteBuyApaBenfdtlsComponent", () => {
  let component: QuoteMngquoteBuyApaBenfdtlsComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyApaBenfdtlsComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyApaBenfdtlsComponent],
      providers: [
        QuoteBuyServiceService,
        { provide: CommonToasterService, useValue: {} },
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
    fixture = TestBed.createComponent(QuoteMngquoteBuyApaBenfdtlsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
