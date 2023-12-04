import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewlifesubsMdfyIdcardnatureComponent } from "./policy-mngpolicy-viewlifesubs-mdfy-idcardnature.component";

describe("PolicyMngpolicyViewlifesubsMdfyIdcardnatureComponent", () => {
  let component: PolicyMngpolicyViewlifesubsMdfyIdcardnatureComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewlifesubsMdfyIdcardnatureComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMngpolicyViewlifesubsMdfyIdcardnatureComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      PolicyMngpolicyViewlifesubsMdfyIdcardnatureComponent
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
