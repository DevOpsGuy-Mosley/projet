import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteShareComponent } from './quote-mngquote-share.component';

describe('QuoteMngquoteShareComponent', () => {
  let component: QuoteMngquoteShareComponent;
  let fixture: ComponentFixture<QuoteMngquoteShareComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteShareComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteShareComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
