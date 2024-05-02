import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ClaimMngclaimInitactiveStprComponent } from "./claim-mngclaim-initactive-stpr.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { ClaimMngclaimInitactiveContComponent } from "../claims/claim-mngclaim-initactive-cont/claim-mngclaim-initactive-cont.component";
import { ClaimMngclaimInitactivePersonComponent } from "../claims/claim-mngclaim-initactive-person/claim-mngclaim-initactive-person.component";
import { ClaimMngclaimInitactiveAccdntComponent } from "../claims/claim-mngclaim-initactive-accdnt/claim-mngclaim-initactive-accdnt.component";

describe("ClaimMngclaimInitactiveStprComponent", () => {
  let component: ClaimMngclaimInitactiveStprComponent;
  let fixture: ComponentFixture<ClaimMngclaimInitactiveStprComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [
        ClaimMngclaimInitactiveStprComponent,
        ClaimMngclaimInitactiveContComponent,
        ClaimMngclaimInitactivePersonComponent,
        ClaimMngclaimInitactiveAccdntComponent,
      ],

      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ClaimMngclaimInitactiveStprComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
