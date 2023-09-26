import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteMngquoteViewAutoComponent } from './quote-mngquote-view-auto.component';

describe('QuoteMngquoteViewAutoComponent', () => {
  let component: QuoteMngquoteViewAutoComponent;
  let fixture: ComponentFixture<QuoteMngquoteViewAutoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuoteMngquoteViewAutoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteViewAutoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
