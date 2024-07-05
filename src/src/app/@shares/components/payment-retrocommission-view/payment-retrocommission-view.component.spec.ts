import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaymentRetrocommissionViewComponent } from './payment-retrocommission-view.component';

describe('PaymentRetrocommissionViewComponent', () => {
  let component: PaymentRetrocommissionViewComponent;
  let fixture: ComponentFixture<PaymentRetrocommissionViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PaymentRetrocommissionViewComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentRetrocommissionViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
