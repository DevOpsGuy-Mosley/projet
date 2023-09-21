import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CstmzoneCstmqueriesComponent } from './cstmzone-cstmqueries.component';

describe('CstmzoneCstmqueriesComponent', () => {
  let component: CstmzoneCstmqueriesComponent;
  let fixture: ComponentFixture<CstmzoneCstmqueriesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CstmzoneCstmqueriesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CstmzoneCstmqueriesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
