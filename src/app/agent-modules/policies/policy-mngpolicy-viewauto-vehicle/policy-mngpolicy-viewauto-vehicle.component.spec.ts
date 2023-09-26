import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyMngpolicyViewautoVehicleComponent } from './policy-mngpolicy-viewauto-vehicle.component';

describe('PolicyMngpolicyViewautoVehicleComponent', () => {
  let component: PolicyMngpolicyViewautoVehicleComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewautoVehicleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PolicyMngpolicyViewautoVehicleComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PolicyMngpolicyViewautoVehicleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
