import { ComponentFixture, TestBed } from "@angular/core/testing";

import { MoloMoloBeneficiaryFormsComponent } from "./molo-molo-beneficiary-forms.component";

describe("MoloMoloBeneficiaryFormsComponent", () => {
  let component: MoloMoloBeneficiaryFormsComponent;
  let fixture: ComponentFixture<MoloMoloBeneficiaryFormsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MoloMoloBeneficiaryFormsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(MoloMoloBeneficiaryFormsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
