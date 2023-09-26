import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteBuyBenfdtlsComponent } from './quote-mngquote-buy-benfdtls.component';

describe('QuoteMngquoteBuyBenfdtlsComponent', () => {
  let component: QuoteMngquoteBuyBenfdtlsComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyBenfdtlsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteBuyBenfdtlsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyBenfdtlsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
