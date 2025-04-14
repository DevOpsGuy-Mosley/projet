import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MakePaymentFormsComponent } from './make-payment-forms.component';

describe('MakePaymentFormsComponent', () => {
  let component: MakePaymentFormsComponent;
  let fixture: ComponentFixture<MakePaymentFormsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MakePaymentFormsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MakePaymentFormsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
