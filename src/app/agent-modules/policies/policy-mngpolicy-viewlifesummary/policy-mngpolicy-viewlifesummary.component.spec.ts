import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyMngpolicyViewlifesummaryComponent } from './policy-mngpolicy-viewlifesummary.component';

describe('PolicyMngpolicyViewlifesummaryComponent', () => {
  let component: PolicyMngpolicyViewlifesummaryComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewlifesummaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PolicyMngpolicyViewlifesummaryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewlifesummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
