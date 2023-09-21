import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CstmzoneCstmqueriesVieweditComponent } from './cstmzone-cstmqueries-viewedit.component';

describe('CstmzoneCstmqueriesVieweditComponent', () => {
  let component: CstmzoneCstmqueriesVieweditComponent;
  let fixture: ComponentFixture<CstmzoneCstmqueriesVieweditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CstmzoneCstmqueriesVieweditComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CstmzoneCstmqueriesVieweditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
