import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainInsuredQuestionnaireComponent } from './main-insured-questionnaire.component';

describe('MainInsuredQuestionnaireComponent', () => {
  let component: MainInsuredQuestionnaireComponent;
  let fixture: ComponentFixture<MainInsuredQuestionnaireComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MainInsuredQuestionnaireComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MainInsuredQuestionnaireComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
