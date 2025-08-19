import { ComponentFixture, TestBed } from "@angular/core/testing";

import { InsuredMedicalQuestionnaireComponent } from "./insured-medical-questionnaire.component";

describe("InsuredMedicalQuestionnaireComponent", () => {
  let component: InsuredMedicalQuestionnaireComponent;
  let fixture: ComponentFixture<InsuredMedicalQuestionnaireComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InsuredMedicalQuestionnaireComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(InsuredMedicalQuestionnaireComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
