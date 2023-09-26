import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyMngpolicyViewlifecontComponent } from './policy-mngpolicy-viewlifecont.component';

describe('PolicyMngpolicyViewlifecontComponent', () => {
  let component: PolicyMngpolicyViewlifecontComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewlifecontComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PolicyMngpolicyViewlifecontComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewlifecontComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
