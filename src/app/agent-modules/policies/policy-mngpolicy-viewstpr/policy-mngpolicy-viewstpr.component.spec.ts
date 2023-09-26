import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyMngpolicyViewstprComponent } from './policy-mngpolicy-viewstpr.component';

describe('PolicyMngpolicyViewstprComponent', () => {
  let component: PolicyMngpolicyViewstprComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewstprComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PolicyMngpolicyViewstprComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewstprComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
