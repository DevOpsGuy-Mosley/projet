import { QuoteMngquoteBuyAutoDrvrinfoComponent } from "&app/agent-modules/agent-mandataire/quotes/manage-quotes/quote-mngquote-buy-auto-drvrinfo/quote-mngquote-buy-auto-drvrinfo.component";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import {
  MatDialogRef,
  MAT_DIALOG_DATA,
  MatDialogModule,
} from "@angular/material/dialog";

describe("QuoteMngquoteBuyAutoDrvrinfoComponent", () => {
  let component: QuoteMngquoteBuyAutoDrvrinfoComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyAutoDrvrinfoComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyAutoDrvrinfoComponent],
      providers: [
        QuoteBuyServiceService,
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
    fixture = TestBed.createComponent(QuoteMngquoteBuyAutoDrvrinfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
