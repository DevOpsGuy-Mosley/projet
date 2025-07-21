import { TestBed } from "@angular/core/testing";

import { AzVoyageService } from "./az-voyage.service";
import { ApiService } from "&app/@core/services/api.service";
import { of } from "rxjs";
import {
  AZ_VOYAGE_TYPE_QUOTE,
  QuotesAzVoyageCalcQuoteDTO,
} from "&app/agent-modules/models/azVoyage.module";
import {
  DefaultQuotesAzVoyageCalcQuoteResp,
  DefaultViewAzVayageQuoteRespons,
} from "&app/@shares/constants/defaultQuotesAzVoyageCalcQuoteResp";
import { ViewLifeQuotesReq } from "&app/agent-modules/models";

describe("AzVoyageService", () => {
  let service: AzVoyageService;
  let apiServiceSpy: jasmine.SpyObj<ApiService>;

  beforeEach(() => {
    const apiServiceMock = jasmine.createSpyObj("ApiService", ["_post"]);
    TestBed.configureTestingModule({
      providers: [
        AzVoyageService,
        { provide: ApiService, useValue: apiServiceMock },
      ],
    });
    service = TestBed.inject(AzVoyageService);
    apiServiceSpy = TestBed.inject(ApiService) as jasmine.SpyObj<ApiService>;
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });

  it("should call apiService._post with correct URL and values", () => {
    const mockValues: QuotesAzVoyageCalcQuoteDTO = {
      email: "test@getMaxListeners.com",
      typeQuote: AZ_VOYAGE_TYPE_QUOTE.FOR_A_THIRD_PARTY,
      dateDepart: "2025-01-01",
      dateRetour: "2025-12-31",
      dateNaissance: "1992-05-01",
      paysDestination: "France",
    };

    apiServiceSpy._post.and.returnValue(of(DefaultQuotesAzVoyageCalcQuoteResp));

    service.postQuotesVoyageCalcQuote(mockValues).subscribe((response) => {
      expect(response).toEqual(DefaultQuotesAzVoyageCalcQuoteResp);
    });

    expect(apiServiceSpy._post).toHaveBeenCalledOnceWith(
      "api/Quote/VoyageCalcQuote",
      mockValues,
    );
  });

  it("should call apiService._post with correct URL and ViewVoyageQuote values", () => {
    const mockValues: ViewLifeQuotesReq = {
      customerEmail: "mataza@box.africa",
      customerid: "25884",
      quoteid: "6947",
    };

    apiServiceSpy._post.and.returnValue(of(DefaultViewAzVayageQuoteRespons));

    service.viewVoyageQuote(mockValues).subscribe({
      next: (result) => {
        // Assert: Check that the API response is mapped correctly
        expect(result.apistatus).toBe(true);
        expect(result.saveQuoteReqObj.destination).toBe("Bulgarie");
        expect(result.saveQuoteReqObj.dureeExpirationCommerciale).toBe(
          "2025-02-12",
        );
      },
      error: () => {
        // In case of error, we don't expect to reach here in this test case
        fail("Expected observable to succeed, but it failed.");
      },
    });

    expect(apiServiceSpy._post).toHaveBeenCalledOnceWith(
      "api/Quote/ViewVoyageQuote",
      mockValues,
    );
  });
});
