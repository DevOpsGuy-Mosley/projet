import {
  HttpClientTestingModule,
  HttpTestingController,
} from "@angular/common/http/testing";
import { TestBed } from "@angular/core/testing";
import { ApiService } from "./api.service";
import { HttpParams } from "@angular/common/http";
import { environment } from "&env/environment";

describe("ApiService", () => {
  let service: ApiService;
  let httpMock: HttpTestingController;
  const baseUrl = "http://localhost/api";

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ApiService],
    });
    service = TestBed.inject(ApiService);

    httpMock = TestBed.inject(HttpTestingController);
    service["defaultUrl"] = baseUrl; // override for test
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });

  it("should call http.get with the correct url and params", () => {
    const httpSpy = jasmine.createSpyObj("HttpClient", ["get"]);
    const service = new ApiService(httpSpy as any);
    const params = new HttpParams().set("foo", "bar");
    service._get("/test", params);
    expect(httpSpy.get).toHaveBeenCalledWith(
      environment.serverUrl + "/test",
      jasmine.objectContaining({ params }),
    );
  });

  it("should make a PUT request", () => {
    const body = { foo: "bar" };
    service._put("/test", body).subscribe();
    const req = httpMock.expectOne(`${baseUrl}/test`);
    expect(req.request.method).toBe("PUT");
    expect(req.request.body).toEqual(body);
    req.flush({});
  });

  it("should make a PATCH request", () => {
    const body = { foo: "bar" };
    service._patch("/test", body).subscribe();
    const req = httpMock.expectOne(`${baseUrl}/test`);
    expect(req.request.method).toBe("PATCH");
    expect(req.request.body).toEqual(body);
    req.flush({});
  });

  it("should make a DELETE request", () => {
    service._delete("/test").subscribe();
    const req = httpMock.expectOne(`${baseUrl}/test`);
    expect(req.request.method).toBe("DELETE");
    req.flush({});
  });
});
