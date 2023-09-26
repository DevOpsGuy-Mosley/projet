import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyMngpolicyViewcontModifyComponent } from './policy-mngpolicy-viewcont-modify.component';

describe('PolicyMngpolicyViewcontModifyComponent', () => {
  let component: PolicyMngpolicyViewcontModifyComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewcontModifyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PolicyMngpolicyViewcontModifyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewcontModifyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
