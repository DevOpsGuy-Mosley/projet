import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyMngpolicyViewbenfComponent } from './policy-mngpolicy-viewbenf.component';

describe('PolicyMngpolicyViewbenfComponent', () => {
  let component: PolicyMngpolicyViewbenfComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewbenfComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PolicyMngpolicyViewbenfComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewbenfComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
