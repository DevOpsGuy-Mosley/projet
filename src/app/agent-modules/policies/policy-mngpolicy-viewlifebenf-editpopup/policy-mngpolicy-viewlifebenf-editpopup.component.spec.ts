import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewlifebenfEditpopupComponent } from "./policy-mngpolicy-viewlifebenf-editpopup.component";

describe("PolicyMngpolicyViewlifebenfEditpopupComponent", () => {
  let component: PolicyMngpolicyViewlifebenfEditpopupComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewlifebenfEditpopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMngpolicyViewlifebenfEditpopupComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      PolicyMngpolicyViewlifebenfEditpopupComponent
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
