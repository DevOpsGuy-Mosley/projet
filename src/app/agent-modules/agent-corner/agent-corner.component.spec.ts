import { ComponentFixture, TestBed } from "@angular/core/testing";

import { AgentCornerComponent } from "./agent-corner.component";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { TranslationService } from "&app/@core/utils";
import { HttpClientTestingModule } from "@angular/common/http/testing";

describe("AgentCornerComponent", () => {
  let component: AgentCornerComponent;
  let fixture: ComponentFixture<AgentCornerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AgentCornerComponent],
      providers: [TranslationService],
      imports: [HttpClientTestingModule, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AgentCornerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
