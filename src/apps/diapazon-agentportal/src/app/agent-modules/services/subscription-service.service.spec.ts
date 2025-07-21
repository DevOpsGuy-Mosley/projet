import { TestBed } from "@angular/core/testing";

import { SubscriptionServiceService } from "./subscription-service.service";
import {
  HttpClientTestingModule,
  HttpTestingController,
} from "@angular/common/http/testing";

describe("SubscriptionServiceService", () => {
  let service: SubscriptionServiceService;
  let httpMock: HttpTestingController;
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [SubscriptionServiceService],
    });
    service = TestBed.inject(SubscriptionServiceService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify(); // Verify that there are no outstanding requests
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
