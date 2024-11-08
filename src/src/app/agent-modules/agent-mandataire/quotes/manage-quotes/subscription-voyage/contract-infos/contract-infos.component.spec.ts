import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ContractInfosComponent } from "./contract-infos.component";
import {
  TranslateModule,
  TranslateLoader,
  TranslateFakeLoader,
  TranslateService,
} from "@ngx-translate/core";
import { HttpClient } from "@angular/common/http";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { NO_ERRORS_SCHEMA } from "@angular/core";

describe("ContractInfosComponent", () => {
  let component: ContractInfosComponent;
  let fixture: ComponentFixture<ContractInfosComponent>;
  let translateService: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ContractInfosComponent],
      imports: [
        HttpClientTestingModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader,
            deps: [HttpClient],
          },
        }),
      ],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    translateService = TestBed.inject(TranslateService);
    fixture = TestBed.createComponent(ContractInfosComponent);
    component = fixture.componentInstance;
    translateService.setTranslation("en", {
      start_date: "Start Date",
      return_date: "Return Date",
      expiration_date: "Expiration Date",
      cont_length: "Contract Length",
      full_name: "Full Name",
      dob: "Date of Birth",
      destination: "Destination",
      telephone_no: "Telephone Number",
      postal_address: "Postal Address",
      passport_no: "Passport Number",
      premium_payable: "Premium Payable",
      previs: "Previous",
      save: "Save",
    });
    // Use the default language
    translateService.use("en");

    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
  it("should display translated contract information correctly", () => {
    const compiled = fixture.debugElement.nativeElement;

    // Check if the translation is correctly applied
    expect(
      compiled.querySelector("#departure-date-title").textContent.trim(),
    ).toBe("Start Date:");
    expect(
      compiled.querySelector("#return-date-title").textContent.trim(),
    ).toBe("Return Date:");

    // Check static text values
    expect(
      compiled.querySelector("#departure-date-value").textContent.trim(),
    ).toBe("09/08/2024");
    expect(
      compiled.querySelector("#return-date-value").textContent.trim(),
    ).toBe("09/08/2024");
  });

  it("should display translated button text", () => {
    const compiled = fixture.debugElement.nativeElement;

    // Check button translations
    expect(compiled.querySelector("#btn-previous").textContent.trim()).toBe(
      "Previous",
    );
    expect(compiled.querySelector("#btn-save").textContent.trim()).toBe("Save");
  });
});
