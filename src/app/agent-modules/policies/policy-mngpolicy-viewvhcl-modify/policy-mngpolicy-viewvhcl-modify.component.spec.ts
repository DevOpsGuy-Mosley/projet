import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyMngpolicyViewvhclModifyComponent } from './policy-mngpolicy-viewvhcl-modify.component';

describe('PolicyMngpolicyViewvhclModifyComponent', () => {
  let component: PolicyMngpolicyViewvhclModifyComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewvhclModifyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PolicyMngpolicyViewvhclModifyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewvhclModifyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
