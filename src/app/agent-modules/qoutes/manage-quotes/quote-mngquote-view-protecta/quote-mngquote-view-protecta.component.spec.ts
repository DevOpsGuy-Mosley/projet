import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteViewProtectaComponent } from './quote-mngquote-view-protecta.component';

describe('QuoteMngquoteViewProtectaComponent', () => {
  let component: QuoteMngquoteViewProtectaComponent;
  let fixture: ComponentFixture<QuoteMngquoteViewProtectaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteViewProtectaComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteViewProtectaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
