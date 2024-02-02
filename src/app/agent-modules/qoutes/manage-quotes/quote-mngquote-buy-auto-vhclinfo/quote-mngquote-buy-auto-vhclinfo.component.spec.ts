import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteBuyAutoVhclinfoComponent } from "./quote-mngquote-buy-auto-vhclinfo.component";
import { UserService } from "&app/@core/services/user-service";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { InfoserviceServiceService } from "&app/agent-modules/services/infoservice-service.service";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";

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
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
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
