import { ComponentFixture, TestBed } from "@angular/core/testing";

import { AgentMandataireComponent } from "./agent-mandataire.component";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";

describe("AgentMandataireComponent", () => {
  let component: AgentMandataireComponent;
  let fixture: ComponentFixture<AgentMandataireComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AgentMandataireComponent],
      imports: [
        NoopAnimationsModule,
        HttpClientTestingModule,
        ...TRANSLATE_MODULES,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AgentMandataireComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
