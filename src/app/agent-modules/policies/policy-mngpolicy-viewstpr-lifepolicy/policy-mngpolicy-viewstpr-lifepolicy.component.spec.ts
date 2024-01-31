import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewstprLifepolicyComponent } from "./policy-mngpolicy-viewstpr-lifepolicy.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";

describe("PolicyMngpolicyViewstprLifepolicyComponent", () => {
  let component: PolicyMngpolicyViewstprLifepolicyComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewstprLifepolicyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMngpolicyViewstprLifepolicyComponent],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      PolicyMngpolicyViewstprLifepolicyComponent,
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
