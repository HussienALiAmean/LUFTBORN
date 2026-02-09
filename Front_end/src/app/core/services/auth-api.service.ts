import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpService } from './http.service';
import { Result } from '../models/Result.model';
import { AuthResponse } from '../models/AuthResponse.model';


@Injectable({ providedIn: 'root' })
export class AuthApiService {
  
  constructor(private http: HttpService) {}

  login(credentials: { email: string; password: string }): Observable<Result<AuthResponse>> {
    return this.http.post<Result<AuthResponse>>('auth/login', credentials, true);
  }

  loginByadfs(adfsToken: string): Observable<Result<AuthResponse>> {
    return this.http.post<Result<AuthResponse>>('auth/adfs-login', {adfsToken: adfsToken}, true);
  }
    
  register(data: { email: string; password: string }): Observable<Result<AuthResponse>> {
    return this.http.post<Result<AuthResponse>>('auth/register', data, true);
  }

  refreshToken(refreshToken: string): Observable<Result<AuthResponse>> {
    return this.http.post<Result<AuthResponse>>('auth/refresh', {refreshToken: refreshToken });
  }
}