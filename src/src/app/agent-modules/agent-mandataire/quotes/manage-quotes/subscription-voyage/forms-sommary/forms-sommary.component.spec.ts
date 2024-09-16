import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormsSommaryComponent } from './forms-sommary.component';

describe('FormsSommaryComponent', () => {
  let component: FormsSommaryComponent;
  let fixture: ComponentFixture<FormsSommaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FormsSommaryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FormsSommaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
