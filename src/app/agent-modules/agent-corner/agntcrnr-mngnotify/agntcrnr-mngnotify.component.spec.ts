import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgntcrnrMngnotifyComponent } from './agntcrnr-mngnotify.component';

describe('AgntcrnrMngnotifyComponent', () => {
  let component: AgntcrnrMngnotifyComponent;
  let fixture: ComponentFixture<AgntcrnrMngnotifyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AgntcrnrMngnotifyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AgntcrnrMngnotifyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
