import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ClaimMngclaimIntAutostprComponent } from "./claim-mngclaim-int-autostpr.component";
import { MessageService } from "primeng/api";
import { InfoserviceServiceService } from "../services/infoservice-service.service";

describe("ClaimMngclaimIntAutostprComponent", () => {
  let component: ClaimMngclaimIntAutostprComponent;
  let fixture: ComponentFixture<ClaimMngclaimIntAutostprComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ClaimMngclaimIntAutostprComponent],
      providers: [InfoserviceServiceService, MessageService],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ClaimMngclaimIntAutostprComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
