import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyMngpolicyViewautoSummaryComponent } from './policy-mngpolicy-viewauto-summary.component';

describe('PolicyMngpolicyViewautoSummaryComponent', () => {
  let component: PolicyMngpolicyViewautoSummaryComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewautoSummaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PolicyMngpolicyViewautoSummaryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewautoSummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
