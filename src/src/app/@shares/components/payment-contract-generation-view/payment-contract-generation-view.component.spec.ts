import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaymentContractGenerationViewComponent } from './payment-contract-generation-view.component';

describe('PaymentContractGenerationViewComponent', () => {
  let component: PaymentContractGenerationViewComponent;
  let fixture: ComponentFixture<PaymentContractGenerationViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PaymentContractGenerationViewComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentContractGenerationViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
