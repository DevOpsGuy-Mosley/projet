import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgentMandataireComponent } from './agent-mandataire.component';

describe('AgentMandataireComponent', () => {
  let component: AgentMandataireComponent;
  let fixture: ComponentFixture<AgentMandataireComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AgentMandataireComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AgentMandataireComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
