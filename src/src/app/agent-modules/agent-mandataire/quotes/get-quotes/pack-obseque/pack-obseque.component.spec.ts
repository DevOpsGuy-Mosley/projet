import { ComponentFixture, TestBed } from "@angular/core/testing";
import { PackObsequeComponent } from "./pack-obseque.component";
import { FormBuilder } from "@angular/forms";
import { NO_ERRORS_SCHEMA } from "@angular/compiler";
import { RouterModule } from "@angular/router";

describe("PackObsequeComponent", () => {
  let component: PackObsequeComponent;
  let fixture: ComponentFixture<PackObsequeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PackObsequeComponent],
      imports: [RouterModule.forRoot([])],
      providers: [FormBuilder],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(PackObsequeComponent);
    component = fixture.componentInstance;

    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
