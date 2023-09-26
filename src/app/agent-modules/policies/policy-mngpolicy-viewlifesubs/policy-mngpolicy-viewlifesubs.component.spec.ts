import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyMngpolicyViewlifesubsComponent } from './policy-mngpolicy-viewlifesubs.component';

describe('PolicyMngpolicyViewlifesubsComponent', () => {
  let component: PolicyMngpolicyViewlifesubsComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewlifesubsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PolicyMngpolicyViewlifesubsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewlifesubsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
