import { ComponentFixture, TestBed } from "@angular/core/testing";
import { UserService } from "&app/@core/services/user-service";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { CountriesService } from "&app/agent-modules/services/countries.service";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { EmailValidatorsService } from "&app/agent-modules/services/email-validators.service";
import { ProductsService } from "&app/agent-modules/services/products.service";
import { DatePipe } from "@angular/common";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { CstmzoneCustomerdtlsAddcustComponent } from "&app/agent-modules/agent-mandataire/customer-zone/cstmzone-customerdtls-addcust/cstmzone-customerdtls-addcust.component";

describe("CstmzoneCustomerdtlsAddcustComponent", () => {
  let component: CstmzoneCustomerdtlsAddcustComponent;
  let fixture: ComponentFixture<CstmzoneCustomerdtlsAddcustComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CstmzoneCustomerdtlsAddcustComponent],
      providers: [
        DatePipe,
        UserService,
        ProductsService,
        CountriesService,
        CustomerServiceService,
        ValidateDateOfBirthService,
        EmailValidatorsService,
        { provide: MatDialogRef, useValue: fakeMatDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CstmzoneCustomerdtlsAddcustComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
