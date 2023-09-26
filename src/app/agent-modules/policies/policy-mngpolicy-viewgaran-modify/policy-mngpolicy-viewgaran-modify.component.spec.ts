import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyMngpolicyViewgaranModifyComponent } from './policy-mngpolicy-viewgaran-modify.component';

describe('PolicyMngpolicyViewgaranModifyComponent', () => {
  let component: PolicyMngpolicyViewgaranModifyComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewgaranModifyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PolicyMngpolicyViewgaranModifyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewgaranModifyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
