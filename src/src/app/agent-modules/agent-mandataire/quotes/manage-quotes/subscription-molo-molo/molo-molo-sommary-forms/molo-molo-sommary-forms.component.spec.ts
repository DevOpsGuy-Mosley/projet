import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MoloMoloSommaryFormsComponent } from './molo-molo-sommary-forms.component';

describe('MoloMoloSommaryFormsComponent', () => {
  let component: MoloMoloSommaryFormsComponent;
  let fixture: ComponentFixture<MoloMoloSommaryFormsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MoloMoloSommaryFormsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MoloMoloSommaryFormsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
