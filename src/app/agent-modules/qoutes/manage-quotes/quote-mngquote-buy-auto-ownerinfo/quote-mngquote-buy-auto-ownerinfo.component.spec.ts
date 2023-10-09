import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteBuyAutoOwnerinfoComponent } from './quote-mngquote-buy-auto-ownerinfo.component';

describe('QuoteMngquoteBuyAutoOwnerinfoComponent', () => {
  let component: QuoteMngquoteBuyAutoOwnerinfoComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyAutoOwnerinfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteBuyAutoOwnerinfoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyAutoOwnerinfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
