import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ClaimMngclaimInitactiveStprComponent } from "./claim-mngclaim-initactive-stpr.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";

describe("ClaimMngclaimInitactiveStprComponent", () => {
  let component: ClaimMngclaimInitactiveStprComponent;
  let fixture: ComponentFixture<ClaimMngclaimInitactiveStprComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ClaimMngclaimInitactiveStprComponent],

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
