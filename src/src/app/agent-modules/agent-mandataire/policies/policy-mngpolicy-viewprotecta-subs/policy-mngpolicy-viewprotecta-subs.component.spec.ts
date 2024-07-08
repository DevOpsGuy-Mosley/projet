import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewprotectaSubsComponent } from "./policy-mngpolicy-viewprotecta-subs.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";

describe("PolicyMngpolicyViewprotectaSubsComponent", () => {
  let component: PolicyMngpolicyViewprotectaSubsComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewprotectaSubsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMngpolicyViewprotectaSubsComponent],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewprotectaSubsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
