import { TestBed } from "@angular/core/testing";

import { SubscriptionServiceService } from "./subscription-service.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";

describe("SubscriptionServiceService", () => {
  let service: SubscriptionServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [SubscriptionServiceService],
    });
    service = TestBed.inject(SubscriptionServiceService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
