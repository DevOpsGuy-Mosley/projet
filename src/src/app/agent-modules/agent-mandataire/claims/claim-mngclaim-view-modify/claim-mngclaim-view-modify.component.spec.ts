import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ClaimMngclaimViewModifyComponent } from "./claim-mngclaim-view-modify.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";

describe("ClaimMngclaimViewModifyComponent", () => {
  let component: ClaimMngclaimViewModifyComponent;
  let fixture: ComponentFixture<ClaimMngclaimViewModifyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ClaimMngclaimViewModifyComponent],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ClaimMngclaimViewModifyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
