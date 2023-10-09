import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteBuyAutoCorrectinfoComponent } from './quote-mngquote-buy-auto-correctinfo.component';

describe('QuoteMngquoteBuyAutoCorrectinfoComponent', () => {
  let component: QuoteMngquoteBuyAutoCorrectinfoComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyAutoCorrectinfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteBuyAutoCorrectinfoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyAutoCorrectinfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
