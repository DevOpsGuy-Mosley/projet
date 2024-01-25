import { ComponentFixture, TestBed } from "@angular/core/testing";

import { CstmzoneCstmqueriesViewComponent } from "./cstmzone-cstmqueries-view.component";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { QueryServiceService } from "&app/agent-modules/services/query-service.service";

describe("CstmzoneCstmqueriesViewComponent", () => {
  let component: CstmzoneCstmqueriesViewComponent;
  let fixture: ComponentFixture<CstmzoneCstmqueriesViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CstmzoneCstmqueriesViewComponent],
      providers: [QueryServiceService],
      imports: [FormsModule, ReactiveFormsModule],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CstmzoneCstmqueriesViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
