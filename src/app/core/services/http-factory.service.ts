import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

class PublicHttp {
  private apiUrl = 'https://admin.nawahscientific.com'; // Base API URL
  headers?: HttpHeaders;

  constructor(private http: HttpClient) {
    this.headers = this.setHeaders();
  }

  setHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'application/json',
      Accept: 'application/json',
    });
  }

  get<T>(url: string, params?: HttpParams): Observable<T> {
    return this.http.get<T>(`${this.apiUrl}/${url}`, {
      params,
      headers: this.headers,
    });
  }

  post<T>(url: string, data: any, params?: HttpParams): Observable<T> {
    return this.http.post<T>(`${this.apiUrl}/${url}`, data, {
      params,
      headers: this.headers,
    });
  }

  put<T>(url: string, data: any, params?: HttpParams): Observable<T> {
    return this.http.put<T>(`${this.apiUrl}/${url}`, data, {
      params,
      headers: this.headers,
    });
  }

  delete<T>(url: string, params?: HttpParams): Observable<T> {
    return this.http.delete<T>(`${this.apiUrl}/${url}`, {
      params,
      headers: this.headers,
    });
  }

  patch<T>(url: string, data: any, params?: HttpParams): Observable<T> {
    return this.http.patch<T>(`${this.apiUrl}/${url}`, data, {
      params,
      headers: this.headers,
    });
  }
}

class AuthHttp extends PublicHttp {
  override setHeaders(): HttpHeaders {
    // const token = localStorage.getItem('token'); // Replace with your token retrieval logic
    return new HttpHeaders({
      // Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    });
  }
}

@Injectable({
  providedIn: 'root',
})
export class HttpFactoryService {
  authHttpService: any;
  publicHttpService: any;

  constructor(private http: HttpClient) {
    this.authHttpService = new AuthHttp(this.http);
    this.publicHttpService = new PublicHttp(this.http);
  }

  getHttpService(isAuthRequired: boolean) {
    return isAuthRequired ? this.authHttpService : this.publicHttpService;
  }

  // ! invest
  get<T>(
    isAuthRequired: boolean,
    url: string,
    params?: HttpParams
  ): Observable<T> {
    const service = this.getHttpService(isAuthRequired);
    return service.get(url, params);
  }

  post<T>(
    isAuthRequired: boolean,
    url: string,
    data: any,
    params?: HttpParams
  ): Observable<T> {
    const service = this.getHttpService(isAuthRequired);
    return service.post(url, data, params);
  }

  put<T>(
    isAuthRequired: boolean,
    url: string,
    data: any,
    params?: HttpParams
  ): Observable<T> {
    const service = this.getHttpService(isAuthRequired);
    return service.put(url, data, params);
  }

  delete<T>(
    isAuthRequired: boolean,
    url: string,
    params?: HttpParams
  ): Observable<T> {
    const service = this.getHttpService(isAuthRequired);
    return service.delete(url, params);
  }

  patch<T>(
    isAuthRequired: boolean,
    url: string,
    data: any,
    params?: HttpParams
  ): Observable<T> {
    const service = this.getHttpService(isAuthRequired);
    return service.patch(url, data, params);
  }
}

// service for creating token get token from local

// await HttpFactoryService.get(true,url,params)
