import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyMngpolicyViewlifecontMdfyComponent } from './policy-mngpolicy-viewlifecont-mdfy.component';

describe('PolicyMngpolicyViewlifecontMdfyComponent', () => {
  let component: PolicyMngpolicyViewlifecontMdfyComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewlifecontMdfyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PolicyMngpolicyViewlifecontMdfyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewlifecontMdfyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
