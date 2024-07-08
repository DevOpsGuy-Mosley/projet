import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewdocComponent } from "./policy-mngpolicy-viewdoc.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";

describe("PolicyMngpolicyViewdocComponent", () => {
  let component: PolicyMngpolicyViewdocComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewdocComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMngpolicyViewdocComponent],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewdocComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
