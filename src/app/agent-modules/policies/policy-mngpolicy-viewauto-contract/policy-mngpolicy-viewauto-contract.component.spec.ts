import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyMngpolicyViewautoContractComponent } from './policy-mngpolicy-viewauto-contract.component';

describe('PolicyMngpolicyViewautoContractComponent', () => {
  let component: PolicyMngpolicyViewautoContractComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewautoContractComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PolicyMngpolicyViewautoContractComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewautoContractComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
