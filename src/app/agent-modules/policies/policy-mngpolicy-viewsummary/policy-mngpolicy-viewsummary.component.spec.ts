import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyMngpolicyViewsummaryComponent } from './policy-mngpolicy-viewsummary.component';

describe('PolicyMngpolicyViewsummaryComponent', () => {
  let component: PolicyMngpolicyViewsummaryComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewsummaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PolicyMngpolicyViewsummaryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewsummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
