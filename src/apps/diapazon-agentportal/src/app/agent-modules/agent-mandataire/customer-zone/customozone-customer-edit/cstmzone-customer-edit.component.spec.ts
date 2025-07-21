import { ComponentFixture, TestBed } from "@angular/core/testing";

import { CustomerzoneCustomerEditComponent } from "./cstmzone-customer-edit.component";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { DatePipe } from "@angular/common";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";

describe("CstmzoneCustomerdtlsViewpopupComponent", () => {
  let component: CustomerzoneCustomerEditComponent;
  let fixture: ComponentFixture<CustomerzoneCustomerEditComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CustomerzoneCustomerEditComponent],
      providers: [
        CustomerServiceService,
        DatePipe,
        ValidateDateOfBirthService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CustomerzoneCustomerEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
