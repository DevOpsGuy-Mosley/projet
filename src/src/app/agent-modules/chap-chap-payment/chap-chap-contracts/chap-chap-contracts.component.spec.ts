import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ChapChapContractsComponent } from "./chap-chap-contracts.component";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatDialogModule } from "@angular/material/dialog";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { TranslationService } from "&app/@core/utils";
import {
  TranslateModule,
  TranslateLoader,
  TranslateFakeLoader,
} from "@ngx-translate/core";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";

describe("ChapChapContractsComponent", () => {
  let component: ChapChapContractsComponent;
  let fixture: ComponentFixture<ChapChapContractsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ChapChapContractsComponent],
      imports: [
        MatFormFieldModule,
        MatInputModule,
        FormsModule,
        BrowserAnimationsModule,
        MatDialogModule,
        ReactiveFormsModule,
        HttpClientTestingModule,
        MatDialogModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader,
          },
        }),
      ],
      providers: [TranslationService, AgentpoliciesServiceService],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ChapChapContractsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
