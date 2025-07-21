import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PolicyMngpolicyViewstprLifepolicyComponent } from "./policy-mngpolicy-viewstpr-lifepolicy.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { PolicyMngpolicyViewlifecontComponent } from "../policy-mngpolicy-viewlifecont/policy-mngpolicy-viewlifecont.component";
import { PolicyMngpolicyViewlifesubsComponent } from "../policy-mngpolicy-viewlifesubs/policy-mngpolicy-viewlifesubs.component";
import { PolicyMngpolicyViewlifeinsComponent } from "../policy-mngpolicy-viewlifeins/policy-mngpolicy-viewlifeins.component";
import { PolicyMngpolicyViewlifebenfComponent } from "../policy-mngpolicy-viewlifebenf/policy-mngpolicy-viewlifebenf.component";
import { PolicyMngpolicyViewlifesummaryComponent } from "../policy-mngpolicy-viewlifesummary/policy-mngpolicy-viewlifesummary.component";
import { UserService } from "&app/@core/services/user-service";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { Observable, of } from "rxjs";
import { ActivatedRoute } from "@angular/router";
import { userInfosMock } from "&app/@shares/mocks";
import { policyMockResponse } from "&app/@shares/mocks/policy-mock-response";

describe("PolicyMngpolicyViewstprLifepolicyComponent", () => {
  let component: PolicyMngpolicyViewstprLifepolicyComponent;
  let fixture: ComponentFixture<PolicyMngpolicyViewstprLifepolicyComponent>;
  let userServiceMock: any;

  let activatedRouteMock: { params: Observable<any> };

  let fakeAgentpoliciesService: AgentpoliciesServiceService;

  beforeEach(async () => {
    fakeAgentpoliciesService = jasmine.createSpyObj(
      "AgentpoliciesServiceService",
      {
        CustomerPolicy: of(policyMockResponse),
      },
    );

    userServiceMock = jasmine.createSpyObj("UserService", ["getUserInfos"]);

    activatedRouteMock = {
      params: of({ contractNumber: "12345", email: "test@example.com" }),
    };

    await TestBed.configureTestingModule({
      declarations: [
        PolicyMngpolicyViewstprLifepolicyComponent,
        PolicyMngpolicyViewlifecontComponent,
        PolicyMngpolicyViewlifesubsComponent,
        PolicyMngpolicyViewlifeinsComponent,
        PolicyMngpolicyViewlifebenfComponent,
        PolicyMngpolicyViewlifesummaryComponent,
      ],
      providers: [
        {
          provide: AgentpoliciesServiceService,
          useValue: fakeAgentpoliciesService,
        },
        { provide: UserService, useValue: userServiceMock },
        { provide: ActivatedRoute, useValue: activatedRouteMock },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      PolicyMngpolicyViewstprLifepolicyComponent,
    );

    component = fixture.componentInstance;

    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should call getUserInfos ;  getQueryParams ; getCustomerPolicy and set agentDtls on ngOnInit", () => {
    userServiceMock.getUserInfos.and.returnValue(userInfosMock);
    spyOn(component, "getQueryParams").and.callThrough();

    component.ngOnInit();

    expect(userServiceMock.getUserInfos).toHaveBeenCalled();
    expect(component.agentDtls).toBe(userInfosMock);
    expect(component.getQueryParams).toHaveBeenCalled();
    expect(fakeAgentpoliciesService.CustomerPolicy).toHaveBeenCalled();
  });

  it("should set profilePolicyReq and contractNumber from route params", () => {
    component.ngOnInit();

    expect(component.profilePolicyReq.contractNumber).toBe("12345");
    expect(component.contractNumber).toBe("12345");
    expect(component.profilePolicyReq.customerEmail).toBe("test@example.com");
  });
});
