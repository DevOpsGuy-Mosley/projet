import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaymentsContentsComponent } from './payments-contents.component';

describe('PaymentsContentsComponent', () => {
  let component: PaymentsContentsComponent;
  let fixture: ComponentFixture<PaymentsContentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PaymentsContentsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentsContentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
