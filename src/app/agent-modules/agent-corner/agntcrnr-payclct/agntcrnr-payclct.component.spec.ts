import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgntcrnrPayclctComponent } from './agntcrnr-payclct.component';

describe('AgntcrnrPayclctComponent', () => {
  let component: AgntcrnrPayclctComponent;
  let fixture: ComponentFixture<AgntcrnrPayclctComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AgntcrnrPayclctComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AgntcrnrPayclctComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
