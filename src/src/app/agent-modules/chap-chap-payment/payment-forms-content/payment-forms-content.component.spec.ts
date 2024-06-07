import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaymentFormsContentComponent } from './payment-forms-content.component';

describe('PaymentFormsContentComponent', () => {
  let component: PaymentFormsContentComponent;
  let fixture: ComponentFixture<PaymentFormsContentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PaymentFormsContentComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentFormsContentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
