import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MotorsOverallConditionComponent } from './motors-overall-condition.component';

describe('MotorsOverallConditionComponent', () => {
  let component: MotorsOverallConditionComponent;
  let fixture: ComponentFixture<MotorsOverallConditionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MotorsOverallConditionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MotorsOverallConditionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
