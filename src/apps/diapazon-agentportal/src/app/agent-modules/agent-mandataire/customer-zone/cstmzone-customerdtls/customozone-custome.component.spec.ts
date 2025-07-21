import { ComponentFixture, TestBed } from "@angular/core/testing";

import { CustomerzoneCustomerComponent } from "./customozone-customer.component";
import { UserService } from "&app/@core/services/user-service";
import { CustomerShareService, SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { CountriesService } from "&app/agent-modules/services/countries.service";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { DatePipe } from "@angular/common";
import { MessageService } from "primeng/api";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";

describe("CstmzoneCustomerdtlsComponent", () => {
  let component: CustomerzoneCustomerComponent;
  let fixture: ComponentFixture<CustomerzoneCustomerComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CustomerzoneCustomerComponent],
      providers: [
        DatePipe,
        CustomerServiceService,
        MessageService,
        UserService,
        CountriesService,
        CustomerShareService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CustomerzoneCustomerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
