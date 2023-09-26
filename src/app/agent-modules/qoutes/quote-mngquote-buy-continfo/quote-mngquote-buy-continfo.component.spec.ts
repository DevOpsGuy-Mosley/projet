import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteBuyContinfoComponent } from './quote-mngquote-buy-continfo.component';

describe('QuoteMngquoteBuyContinfoComponent', () => {
  let component: QuoteMngquoteBuyContinfoComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyContinfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteBuyContinfoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyContinfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
