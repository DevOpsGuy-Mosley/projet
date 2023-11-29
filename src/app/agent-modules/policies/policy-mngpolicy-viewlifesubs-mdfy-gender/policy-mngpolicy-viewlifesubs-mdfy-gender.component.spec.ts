import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewlifesubsMdfyGenderComponent } from "./policy-mngpolicy-viewlifesubs-mdfy-gender.component";

describe("PolicyMngpolicyViewlifesubsMdfyGenderComponent", () => {
  let component: PolicyMngpolicyViewlifesubsMdfyGenderComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewlifesubsMdfyGenderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMngpolicyViewlifesubsMdfyGenderComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      PolicyMngpolicyViewlifesubsMdfyGenderComponent
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
