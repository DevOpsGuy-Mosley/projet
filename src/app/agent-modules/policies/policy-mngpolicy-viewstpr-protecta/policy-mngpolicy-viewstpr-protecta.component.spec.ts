import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewstprProtectaComponent } from "./policy-mngpolicy-viewstpr-protecta.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { PolicyMngpolicyViewprotectaContComponent } from "../policy-mngpolicy-viewprotecta-cont/policy-mngpolicy-viewprotecta-cont.component";
import { PolicyMngpolicyViewprotectaSubsComponent } from "../policy-mngpolicy-viewprotecta-subs/policy-mngpolicy-viewprotecta-subs.component";
import { PolicyMngpolicyViewprotectaInsComponent } from "../policy-mngpolicy-viewprotecta-ins/policy-mngpolicy-viewprotecta-ins.component";
import { PolicyMngpolicyViewprotectaBenfComponent } from "../policy-mngpolicy-viewprotecta-benf/policy-mngpolicy-viewprotecta-benf.component";
import { PolicyMngpolicyViewprotectaSumryComponent } from "../policy-mngpolicy-viewprotecta-sumry/policy-mngpolicy-viewprotecta-sumry.component";

describe("PolicyMngpolicyViewstprProtectaComponent", () => {
  let component: PolicyMngpolicyViewstprProtectaComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewstprProtectaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [
        PolicyMngpolicyViewstprProtectaComponent,
        PolicyMngpolicyViewprotectaContComponent,
        PolicyMngpolicyViewprotectaSubsComponent,
        PolicyMngpolicyViewprotectaInsComponent,
        PolicyMngpolicyViewprotectaBenfComponent,
        PolicyMngpolicyViewprotectaSumryComponent,
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewstprProtectaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
