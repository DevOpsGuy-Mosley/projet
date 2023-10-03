import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PunctalpaySummaryValidationComponent } from './punctalpay-summary-validation.component';

describe('PunctalpaySummaryValidationComponent', () => {
  let component: PunctalpaySummaryValidationComponent;
  let fixture: ComponentFixture<PunctalpaySummaryValidationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PunctalpaySummaryValidationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PunctalpaySummaryValidationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
