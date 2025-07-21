import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewprotectaSumryComponent } from "./policy-mngpolicy-viewprotecta-sumry.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";

describe("PolicyMngpolicyViewprotectaSumryComponent", () => {
  let component: PolicyMngpolicyViewprotectaSumryComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewprotectaSumryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMngpolicyViewprotectaSumryComponent],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      PolicyMngpolicyViewprotectaSumryComponent,
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
