import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MoloMoloPaymentFormsComponent } from './molo-molo-payment-forms.component';

describe('MoloMoloPaymentFormsComponent', () => {
  let component: MoloMoloPaymentFormsComponent;
  let fixture: ComponentFixture<MoloMoloPaymentFormsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MoloMoloPaymentFormsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MoloMoloPaymentFormsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
