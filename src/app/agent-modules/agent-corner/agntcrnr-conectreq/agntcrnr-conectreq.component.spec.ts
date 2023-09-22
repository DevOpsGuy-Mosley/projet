import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgntcrnrConectreqComponent } from './agntcrnr-conectreq.component';

describe('AgntcrnrConectreqComponent', () => {
  let component: AgntcrnrConectreqComponent;
  let fixture: ComponentFixture<AgntcrnrConectreqComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AgntcrnrConectreqComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AgntcrnrConectreqComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
