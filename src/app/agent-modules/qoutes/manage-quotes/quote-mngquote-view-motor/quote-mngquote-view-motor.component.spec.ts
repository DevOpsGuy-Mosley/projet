import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteViewMotorComponent } from './quote-mngquote-view-motor.component';

describe('QuoteMngquoteViewMotorComponent', () => {
  let component: QuoteMngquoteViewMotorComponent;
  let fixture: ComponentFixture<QuoteMngquoteViewMotorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteViewMotorComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteViewMotorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
