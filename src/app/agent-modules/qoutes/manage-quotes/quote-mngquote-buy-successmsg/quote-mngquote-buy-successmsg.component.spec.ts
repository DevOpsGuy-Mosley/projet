import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteBuySuccessmsgComponent } from './quote-mngquote-buy-successmsg.component';

describe('QuoteMngquoteBuySuccessmsgComponent', () => {
  let component: QuoteMngquoteBuySuccessmsgComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuySuccessmsgComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteBuySuccessmsgComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuySuccessmsgComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
