import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewstprautoComponent } from "./policy-mngpolicy-viewstprauto.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";

describe("PolicyMngpolicyViewstprautoComponent", () => {
  let component: PolicyMngpolicyViewstprautoComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewstprautoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMngpolicyViewstprautoComponent],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewstprautoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
