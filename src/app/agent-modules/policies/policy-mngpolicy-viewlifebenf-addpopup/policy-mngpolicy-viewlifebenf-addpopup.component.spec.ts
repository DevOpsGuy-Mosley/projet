import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewlifebenfAddpopupComponent } from "./policy-mngpolicy-viewlifebenf-addpopup.component";

describe("PolicyMngpolicyViewlifebenfAddpopupComponent", () => {
  let component: PolicyMngpolicyViewlifebenfAddpopupComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewlifebenfAddpopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyMngpolicyViewlifebenfAddpopupComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      PolicyMngpolicyViewlifebenfAddpopupComponent
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
