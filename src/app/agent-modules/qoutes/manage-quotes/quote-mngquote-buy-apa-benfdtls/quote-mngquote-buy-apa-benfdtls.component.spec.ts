import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteBuyApaBenfdtlsComponent } from './quote-mngquote-buy-apa-benfdtls.component';

describe('QuoteMngquoteBuyApaBenfdtlsComponent', () => {
  let component: QuoteMngquoteBuyApaBenfdtlsComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyApaBenfdtlsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteBuyApaBenfdtlsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyApaBenfdtlsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
