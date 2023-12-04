import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewbenfEditpopupComponent } from "./policy-mngpolicy-viewbenf-editpopup.component";

describe("PolicyMngpolicyViewbenfEditpopupComponent", () => {
  let component: PolicyMngpolicyViewbenfEditpopupComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewbenfEditpopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMngpolicyViewbenfEditpopupComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      PolicyMngpolicyViewbenfEditpopupComponent
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
