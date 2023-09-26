import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyMngpolicyViewgaranComponent } from './policy-mngpolicy-viewgaran.component';

describe('PolicyMngpolicyViewgaranComponent', () => {
  let component: PolicyMngpolicyViewgaranComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewgaranComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PolicyMngpolicyViewgaranComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewgaranComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
