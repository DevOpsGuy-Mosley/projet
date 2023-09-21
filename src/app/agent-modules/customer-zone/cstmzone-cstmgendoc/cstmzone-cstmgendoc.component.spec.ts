import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CstmzoneCstmgendocComponent } from './cstmzone-cstmgendoc.component';

describe('CstmzoneCstmgendocComponent', () => {
  let component: CstmzoneCstmgendocComponent;
  let fixture: ComponentFixture<CstmzoneCstmgendocComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CstmzoneCstmgendocComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CstmzoneCstmgendocComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
