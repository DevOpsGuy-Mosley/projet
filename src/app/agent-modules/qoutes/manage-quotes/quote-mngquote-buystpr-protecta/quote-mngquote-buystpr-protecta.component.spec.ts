import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteBuystprProtectaComponent } from './quote-mngquote-buystpr-protecta.component';

describe('QuoteMngquoteBuystprProtectaComponent', () => {
  let component: QuoteMngquoteBuystprProtectaComponent;
  let fixture: ComponentFixture<QuoteMngquoteBuystprProtectaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteBuystprProtectaComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteBuystprProtectaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
