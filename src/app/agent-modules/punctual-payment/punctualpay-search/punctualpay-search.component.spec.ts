import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PunctualpaySearchComponent } from './punctualpay-search.component';

describe('PunctualpaySearchComponent', () => {
  let component: PunctualpaySearchComponent;
  let fixture: ComponentFixture<PunctualpaySearchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PunctualpaySearchComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PunctualpaySearchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
