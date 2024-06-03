import { ComponentFixture, TestBed } from "@angular/core/testing";

import { CstmzoneCustomerdtlsComponent } from "./cstmzone-customerdtls.component";
import { UserService } from "&app/@core/services/user-service";
import { CustomerShareService, SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { CountriesService } from "&app/agent-modules/services/countries.service";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { DatePipe } from "@angular/common";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { MessageService } from "primeng/api";

describe("CstmzoneCustomerdtlsComponent", () => {
  let component: CstmzoneCustomerdtlsComponent;
  let fixture: ComponentFixture<CstmzoneCustomerdtlsComponent>;
  const fakeMatDialogRef = jasmine.createSpyObj(["close"]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CstmzoneCustomerdtlsComponent],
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
    fixture = TestBed.createComponent(CstmzoneCustomerdtlsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
