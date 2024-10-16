import { HttpClient, HttpParams } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";

import { environment } from "src/environments/environment";

@Injectable({
  providedIn: "root",
})
export class ApiService {
  url: string = environment.serverUrl;

  constructor(private http: HttpClient) {}

  _get<T>(
    endpoint: string,
    params?: HttpParams,
    reqOpts?: { params: HttpParams },
    url?: string,
  ): Observable<T> {
    if (!reqOpts) {
      reqOpts = {
        params: new HttpParams(),
      };
    }

    if (params) {
      reqOpts.params = params as HttpParams;
    }

    if (url) {
      this.url = url;
    } else {
      this.url = environment.serverUrl;
    }

    return this.http.get<T>(`${this.url}${endpoint}`, reqOpts);
  }

  _post<T, R>(endpoint: string, body: T, url?: string): Observable<R> {
    if (url) {
      this.url = url;
    } else {
      this.url = environment.serverUrl;
    }
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    return this.http.post<R>(`${this.url}${endpoint}`, body);
  }

  _put<T, Option>(endpoint: string, body: T, reqOpts?: Option, url?: string) {
    if (url) {
      this.url = url;
    } else {
      this.url = environment.serverUrl;
    }

    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    return this.http.put(`${this.url}${endpoint}`, body, reqOpts!);
  }

  _patch<T, Option>(endpoint: string, body: T, reqOpts?: Option, url?: string) {
    if (url) {
      this.url = url;
    } else {
      this.url = environment.serverUrl;
    }
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    return this.http.patch(`${this.url}${endpoint}`, body, reqOpts!);
  }

  _delete<Option>(endpoint: string, reqOpts?: Option, url?: string) {
    if (url) {
      this.url = url;
    } else {
      this.url = environment.serverUrl;
    }
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    return this.http.delete(`${this.url}${endpoint}`, reqOpts!);
  }
}
