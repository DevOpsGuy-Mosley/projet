import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyMngpolicyViewlifeinsComponent } from './policy-mngpolicy-viewlifeins.component';

describe('PolicyMngpolicyViewlifeinsComponent', () => {
  let component: PolicyMngpolicyViewlifeinsComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewlifeinsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PolicyMngpolicyViewlifeinsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewlifeinsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
