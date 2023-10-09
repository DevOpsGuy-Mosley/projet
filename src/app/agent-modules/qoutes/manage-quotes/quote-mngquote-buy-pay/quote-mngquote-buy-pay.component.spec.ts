import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteBuyPayComponent } from './quote-mngquote-buy-pay.component';

describe('QuoteMngquoteBuyPayComponent', () => {
  let component: QuoteMngquoteBuyPayComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyPayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteBuyPayComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyPayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
