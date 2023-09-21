import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CstmzoneCustomerdtlsViewpopupComponent } from './cstmzone-customerdtls-viewpopup.component';

describe('CstmzoneCustomerdtlsViewpopupComponent', () => {
  let component: CstmzoneCustomerdtlsViewpopupComponent;
  let fixture: ComponentFixture<CstmzoneCustomerdtlsViewpopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CstmzoneCustomerdtlsViewpopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CstmzoneCustomerdtlsViewpopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
