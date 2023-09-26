import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyMngpolicyViewinsComponent } from './policy-mngpolicy-viewins.component';

describe('PolicyMngpolicyViewinsComponent', () => {
  let component: PolicyMngpolicyViewinsComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewinsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PolicyMngpolicyViewinsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewinsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
