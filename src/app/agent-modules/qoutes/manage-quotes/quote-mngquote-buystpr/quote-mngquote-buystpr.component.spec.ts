import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteBuystprComponent } from './quote-mngquote-buystpr.component';

describe('QuoteMngquoteBuystprComponent', () => {
  let component: QuoteMngquoteBuystprComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuystprComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteBuystprComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuystprComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
