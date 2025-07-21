import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewprotectaInsComponent } from "./policy-mngpolicy-viewprotecta-ins.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";

describe("PolicyMngpolicyViewprotectaInsComponent", () => {
  let component: PolicyMngpolicyViewprotectaInsComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewprotectaInsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMngpolicyViewprotectaInsComponent],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewprotectaInsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
