import { TestBed } from "@angular/core/testing";

import { CotationService } from "./cotation.service";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { ApiService } from "&app/@core/services/api.service";

import { of } from "rxjs";
import {
  cotationMotorcycleDtoMockData,
  cotationMotorcycleMockResp,
} from "&app/@core/utils/mocks/cotation-motorcycleDto-mock";

describe("CotationService", () => {
  let service: CotationService;
  let apiServiceSpy: jasmine.SpyObj<ApiService>;

  beforeEach(() => {
    const spy = jasmine.createSpyObj("ApiService", ["_post"]);

    TestBed.configureTestingModule({
      providers: [CotationService, { provide: ApiService, useValue: spy }],
      imports: [HttpClientTestingModule],
    });
    service = TestBed.inject(CotationService);
    apiServiceSpy = TestBed.inject(ApiService) as jasmine.SpyObj<ApiService>;
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });

  it("should call postChapChapCotation and return response", () => {
    // Mock data

    // Mock the _post call
    apiServiceSpy._post.and.returnValue(of(cotationMotorcycleMockResp));

    // Call the service method
    service
      .postChapChapCotation(cotationMotorcycleDtoMockData)
      .subscribe((response) => {
        expect(response).toEqual(cotationMotorcycleMockResp);
      });

    // Check that the _post method was called with the correct arguments
    expect(apiServiceSpy._post).toHaveBeenCalledWith(
      "api/Quote/CalcQuoteMotorcycles",
      cotationMotorcycleDtoMockData,
    );
  });
});
