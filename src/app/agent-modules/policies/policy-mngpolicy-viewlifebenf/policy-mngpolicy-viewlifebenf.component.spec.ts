import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyMngpolicyViewlifebenfComponent } from './policy-mngpolicy-viewlifebenf.component';

describe('PolicyMngpolicyViewlifebenfComponent', () => {
  let component: PolicyMngpolicyViewlifebenfComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewlifebenfComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PolicyMngpolicyViewlifebenfComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewlifebenfComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
