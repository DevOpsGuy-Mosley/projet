import { ComponentFixture, TestBed } from "@angular/core/testing";

import { BeneficiaryFormsContentComponent } from "./beneficiary-forms-content.component";

describe("BeneficiaryFormsContentComponent", () => {
  let component: BeneficiaryFormsContentComponent;
  let fixture: ComponentFixture<BeneficiaryFormsContentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BeneficiaryFormsContentComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(BeneficiaryFormsContentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
