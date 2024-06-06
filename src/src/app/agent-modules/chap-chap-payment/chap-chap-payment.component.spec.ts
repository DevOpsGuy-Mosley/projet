import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChapChapPaymentComponent } from './chap-chap-payment.component';

describe('ChapChapPaymentComponent', () => {
  let component: ChapChapPaymentComponent;
  let fixture: ComponentFixture<ChapChapPaymentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ChapChapPaymentComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ChapChapPaymentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
