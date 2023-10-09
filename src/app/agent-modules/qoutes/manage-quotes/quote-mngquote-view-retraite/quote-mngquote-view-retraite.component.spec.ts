import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteViewRetraiteComponent } from './quote-mngquote-view-retraite.component';

describe('QuoteMngquoteViewRetraiteComponent', () => {
  let component: QuoteMngquoteViewRetraiteComponent;
  let fixture: ComponentFixture<QuoteMngquoteViewRetraiteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteViewRetraiteComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteViewRetraiteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
