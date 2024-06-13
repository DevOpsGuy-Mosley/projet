import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SouscriptionMotorsCorrectInfosComponent } from './souscription-motors-correct-infos.component';

describe('SouscriptionMotorsCorrectInfosComponent', () => {
  let component: SouscriptionMotorsCorrectInfosComponent;
  let fixture: ComponentFixture<SouscriptionMotorsCorrectInfosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SouscriptionMotorsCorrectInfosComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SouscriptionMotorsCorrectInfosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
