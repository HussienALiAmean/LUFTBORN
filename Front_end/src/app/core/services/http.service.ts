import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class HttpService {

  private readonly apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  private getHeaders(skipLoader: boolean = false): HttpHeaders {
    return new HttpHeaders({
      'Skip-Loader': `${skipLoader}`,
    });
  }

  get<T>(url: string, params?: any, skipLoader: boolean = false): Observable<T> {
    return this.http.get<T>(`${this.apiUrl}/${url}`, {
      headers: this.getHeaders(skipLoader),
      params
    });
  }

  post<T>(url: string, body: any, skipLoader: boolean = false): Observable<T> {
    return this.http.post<T>(`${this.apiUrl}/${url}`, body, {
      headers: this.getHeaders(skipLoader)
    });
  }

  put<T>(url: string, body: any, skipLoader: boolean = false): Observable<T> {
    return this.http.put<T>(`${this.apiUrl}/${url}`, body, {
      headers: this.getHeaders(skipLoader)
    });
  }

  delete<T>(url: string, skipLoader: boolean = false): Observable<T> {
    return this.http.delete<T>(`${this.apiUrl}/${url}`, {
      headers: this.getHeaders(skipLoader)
    });
  }
}
