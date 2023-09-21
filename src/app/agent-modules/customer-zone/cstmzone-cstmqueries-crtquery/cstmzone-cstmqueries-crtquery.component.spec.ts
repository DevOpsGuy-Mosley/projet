import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CstmzoneCstmqueriesCrtqueryComponent } from './cstmzone-cstmqueries-crtquery.component';

describe('CstmzoneCstmqueriesCrtqueryComponent', () => {
  let component: CstmzoneCstmqueriesCrtqueryComponent;
  let fixture: ComponentFixture<CstmzoneCstmqueriesCrtqueryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CstmzoneCstmqueriesCrtqueryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CstmzoneCstmqueriesCrtqueryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
