import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PuntualpayPayinfoComponent } from './puntualpay-payinfo.component';

describe('PuntualpayPayinfoComponent', () => {
  let component: PuntualpayPayinfoComponent;
  let fixture: ComponentFixture<PuntualpayPayinfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PuntualpayPayinfoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PuntualpayPayinfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
