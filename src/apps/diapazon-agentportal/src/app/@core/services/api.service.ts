import { HttpClient, HttpParams } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";

import { environment } from "src/environments/environment";

@Injectable({
  providedIn: "root",
})
export class ApiService {
  defaultUrl: string = environment.serverUrl;

  constructor(private http: HttpClient) {}

  _get<T>(
    endpoint: string,
    params?: HttpParams,
    reqOpts?: { params?: HttpParams },
    url?: string,
  ): Observable<T> {
    const baseUrl = url ?? this.defaultUrl;
    const options = {
      ...(reqOpts || {}),
      params: params ?? reqOpts?.params ?? new HttpParams(),
    };
    return this.http.get<T>(`${baseUrl}${endpoint}`, options);
  }

  _post<T, R>(endpoint: string, body: T, url?: string): Observable<R> {
    const baseUrl = url ?? this.defaultUrl;
    return this.http.post<R>(`${baseUrl}${endpoint}`, body);
  }

  _put<T, Option>(endpoint: string, body: T, reqOpts?: Option, url?: string) {
    const baseUrl = url ?? this.defaultUrl;
    return this.http.put(`${baseUrl}${endpoint}`, body, reqOpts ?? {});
  }

  _patch<T, Option>(endpoint: string, body: T, reqOpts?: Option, url?: string) {
    const baseUrl = url ?? this.defaultUrl;
    return this.http.patch(`${baseUrl}${endpoint}`, body, reqOpts ?? {});
  }

  _delete<Option>(endpoint: string, reqOpts?: Option, url?: string) {
    const baseUrl = url ?? this.defaultUrl;
    return this.http.delete(`${baseUrl}${endpoint}`, reqOpts ?? {});
  }
}
