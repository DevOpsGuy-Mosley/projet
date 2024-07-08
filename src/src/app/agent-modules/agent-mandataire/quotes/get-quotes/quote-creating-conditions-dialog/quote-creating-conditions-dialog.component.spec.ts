import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteCreatingConditionsDialogComponent } from "./quote-creating-conditions-dialog.component";
import { UserService } from "&app/@core/services/user-service";
import { TranslationService } from "&app/@core/utils";
import { CustomerShareService, SharedTestingModules } from "&app/@shares";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { LeadsserviceService } from "&app/agent-modules/services/leadsservice.service";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";

describe("QuoteCreatingConditionsDialogComponent", () => {
  let component: QuoteCreatingConditionsDialogComponent;
  let fixture: ComponentFixture<QuoteCreatingConditionsDialogComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteCreatingConditionsDialogComponent],
      providers: [
        LeadsserviceService,
        UserService,
        CustomerServiceService,
        CustomerShareService,
        TranslationService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteCreatingConditionsDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
