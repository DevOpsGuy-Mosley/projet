import { ComponentFixture, TestBed } from "@angular/core/testing";

import { LeadsAddleadComponent } from "./leads-addlead.component";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { EmailValidatorsService } from "&app/agent-modules/services/email-validators.service";
import { LeadsserviceService } from "&app/agent-modules/services/leadsservice.service";
import { ProductsService } from "&app/agent-modules/services/products.service";
import { DatePipe } from "@angular/common";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { ToastrModule, ToastrService } from "ngx-toastr";

describe("LeadsAddleadComponent", () => {
  let component: LeadsAddleadComponent;
  let fixture: ComponentFixture<LeadsAddleadComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LeadsAddleadComponent],
      providers: [
        DatePipe,
        CustomerServiceService,
        LeadsserviceService,
        ValidateDateOfBirthService,
        ProductsService,
        ToastrService,
        EmailValidatorsService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [
        SharedTestingModules,
        ToastrModule.forRoot(),
        ...TRANSLATE_MODULES,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LeadsAddleadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
