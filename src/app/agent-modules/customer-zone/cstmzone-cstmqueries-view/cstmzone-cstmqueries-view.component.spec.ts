import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CstmzoneCstmqueriesViewComponent } from './cstmzone-cstmqueries-view.component';

describe('CstmzoneCstmqueriesViewComponent', () => {
  let component: CstmzoneCstmqueriesViewComponent;
  let fixture: ComponentFixture<CstmzoneCstmqueriesViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CstmzoneCstmqueriesViewComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CstmzoneCstmqueriesViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
