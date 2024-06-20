import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteMngquoteViewAutoComponent } from "./quote-mngquote-view-auto.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { CustomerResp } from "&app/agent-modules/models";
import { Subject, of } from "rxjs";
import { ActivatedRoute } from "@angular/router";

describe("QuoteMngquoteViewAutoComponent", () => {
  let component: QuoteMngquoteViewAutoComponent;
  let fixture: ComponentFixture<QuoteMngquoteViewAutoComponent>;
  let customerServiceService: CustomerServiceService;

  let route: ActivatedRoute;
  let paramsSubject: Subject<any>;
  const customerResponse: CustomerResp = {
    customerdetails: {
      customerID: 0,
      title: "string",
      firstName: "string;",
      lastName: "",
      emailId: "",
      phoneNumber: "",
      pushMessageIdentifier: "string;",
      adminComment: " string;",
      applanguage: "string;",
      dob: " string;",
      diapazonID: " string;",
      oSvrson: " string;",
    },
    apistatus: false,
    apiErrorDtls: {
      errorrCode: "",
      actualError: "",
      errorrTitle: "",
      errorrMessage: "",
    },
  };

  beforeEach(async () => {
    paramsSubject = new Subject<any>();
    await TestBed.configureTestingModule({
      declarations: [QuoteMngquoteViewAutoComponent],
      providers: [
        QuoteServiceService,
        CustomerServiceService,
        {
          provide: ActivatedRoute,
          useValue: { params: paramsSubject.asObservable() },
        },
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteMngquoteViewAutoComponent);
    component = fixture.componentInstance;
    customerServiceService = TestBed.inject(CustomerServiceService);
    route = TestBed.inject(ActivatedRoute);
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  describe("CustomerServiceService method testing", () => {
    it("should call getCustomerDetails from CustomerServiceService", () => {
      spyOn(customerServiceService, "getCustomerDetails").and.callThrough();
      component.ngOnInit();
      expect(customerServiceService.getCustomerDetails).toHaveBeenCalled();
    });

    it("should use the return value from getCustomerDetails", () => {
      spyOn(customerServiceService, "getCustomerDetails").and.returnValue(
        of(customerResponse),
      );
      spyOn(component, "autoQuoteView");

      component.getCustomerDetail();

      // Ensure the subscription has time to process
      fixture.detectChanges();

      expect(customerServiceService.getCustomerDetails).toHaveBeenCalledWith(
        component.customerReq,
      );
      expect(component.customerResp).toEqual(customerResponse);
      expect(component.viewLifeQuotesReq).toEqual({
        agentcode: component.agentDetails.codedp,
        customerEmail: customerResponse.customerdetails.emailId,
        customerid: component.customerId,
        quoteid: component.quoteId,
      });
      // expect(component.autoQuoteView).toHaveBeenCalled();
    });

    it("should update quoteId, customerId, and customerReq.customerId based on route params", () => {
      paramsSubject.next({ quoteId: "123", customerId: "456" });

      fixture.detectChanges();

      expect(component.quoteId).toBe("123");
      expect(component.customerId).toBe("456");
      expect(component.customerReq.customerId).toBe(456);
    });
  });
});
