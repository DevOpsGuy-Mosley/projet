import { ComponentFixture, TestBed } from "@angular/core/testing";

import { UserService } from "&app/@core/services/user-service";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { InfoserviceServiceService } from "&app/agent-modules/services/infoservice-service.service";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";

import { HttpClientTestingModule } from "@angular/common/http/testing";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import {
  MatDialogRef,
  MAT_DIALOG_DATA,
  MatDialogModule,
} from "@angular/material/dialog";
import { QuoteMngquoteBuyAutoVhclinfoComponent } from "&app/agent-modules/agent-mandataire/quotes/manage-quotes/quote-mngquote-buy-auto-vhclinfo/quote-mngquote-buy-auto-vhclinfo.component";

describe("QuoteMngquoteBuyAutoVhclinfoComponent", () => {
  let component: QuoteMngquoteBuyAutoVhclinfoComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyAutoVhclinfoComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteBuyAutoVhclinfoComponent],
      providers: [
        QuoteBuyServiceService,
        InfoserviceServiceService,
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
      // schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyAutoVhclinfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
