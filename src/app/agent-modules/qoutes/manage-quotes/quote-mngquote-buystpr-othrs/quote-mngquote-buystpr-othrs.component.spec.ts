import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteBuystprOthrsComponent } from './quote-mngquote-buystpr-othrs.component';

describe('QuoteMngquoteBuystprOthrsComponent', () => {
  let component: QuoteMngquoteBuystprOthrsComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuystprOthrsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteBuystprOthrsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuystprOthrsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
