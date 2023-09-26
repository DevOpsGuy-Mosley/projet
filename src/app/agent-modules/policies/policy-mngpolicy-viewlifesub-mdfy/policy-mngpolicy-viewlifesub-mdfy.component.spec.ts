import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyMngpolicyViewlifesubMdfyComponent } from './policy-mngpolicy-viewlifesub-mdfy.component';

describe('PolicyMngpolicyViewlifesubMdfyComponent', () => {
  let component: PolicyMngpolicyViewlifesubMdfyComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewlifesubMdfyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PolicyMngpolicyViewlifesubMdfyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewlifesubMdfyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
