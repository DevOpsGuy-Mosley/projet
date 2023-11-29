import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewstprLifepolicyComponent } from "./policy-mngpolicy-viewstpr-lifepolicy.component";

describe("PolicyMngpolicyViewstprLifepolicyComponent", () => {
  let component: PolicyMngpolicyViewstprLifepolicyComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewstprLifepolicyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMngpolicyViewstprLifepolicyComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      PolicyMngpolicyViewstprLifepolicyComponent
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
