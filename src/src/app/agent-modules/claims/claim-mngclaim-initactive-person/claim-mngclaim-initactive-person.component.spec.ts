import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ClaimMngclaimInitactivePersonComponent } from "./claim-mngclaim-initactive-person.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";

describe("ClaimMngclaimInitactivePersonComponent", () => {
  let component: ClaimMngclaimInitactivePersonComponent;
  let fixture: ComponentFixture<ClaimMngclaimInitactivePersonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ClaimMngclaimInitactivePersonComponent],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ClaimMngclaimInitactivePersonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
