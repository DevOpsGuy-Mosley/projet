import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteBuyAutoDrvrinfoComponent } from './quote-mngquote-buy-auto-drvrinfo.component';

describe('QuoteMngquoteBuyAutoDrvrinfoComponent', () => {
  let component: QuoteMngquoteBuyAutoDrvrinfoComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuyAutoDrvrinfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteBuyAutoDrvrinfoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuyAutoDrvrinfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
