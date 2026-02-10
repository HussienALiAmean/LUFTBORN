import { Injectable, signal, computed, EventEmitter } from '@angular/core';
import { tap, catchError, throwError, Observable } from 'rxjs';
import { StorageService } from './storage.service';
import { AuthApiService } from './auth-api.service';
import { JwtHelperService } from '@auth0/angular-jwt';
import { Result } from '../models/Result.model';
import { AuthResponse } from '../models/AuthResponse.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _userId = signal<string>('');
  private _userEmail = signal<string>('');
  public readonly onLogout = new EventEmitter<void>();

  readonly userId = computed(() => this._userId());
  readonly userEmail = computed(() => this._userEmail());

  constructor( private storage: StorageService, private authApi: AuthApiService,private jwtHelper: JwtHelperService) 
  {
    this.initializeUserFromStorage();
  }

  private initializeUserFromStorage(): void 
  {
    const storedToken = this.storage.get<string>('accessToken');
    const refreshToken = this.storage.get<string>('refreshToken');
    if (storedToken && !this.jwtHelper.isTokenExpired(storedToken)) 
      this.parseUserFromToken(storedToken);
    else if (storedToken) 
      this.logout(); 
    else 
      this.storage.remove('token');
  }

  login(credentials: { email: string; password: string }): Observable<Result<AuthResponse>> 
  {
    return this.authApi.login(credentials).pipe(
      tap((res: Result<AuthResponse>) => {
        if (res.isSuccess && res.data) {
          this.handleAuthSuccess(res.data);
        } else {
          throw new Error(res.error || 'Login failed');
        }
      }),
      catchError(err => {
        this.logout();
        return throwError(() => err);
      })
    );
  }

  loginByadfs(adfsToken: string): Observable<Result<AuthResponse>>
  {
    return this.authApi.loginByadfs(adfsToken).pipe(
      tap((res: Result<AuthResponse>) => {
         if (res.isSuccess && res.data) {
          this.handleAuthSuccess(res.data);
        } else {
          throw new Error(res.error || 'ADFS Login failed');
        }
      }),
      catchError(err => {
        this.logout();
        return throwError(() => err);
      })
    );
  }

  register(data: { email: string; password: string }): Observable<Result<AuthResponse>> 
  {
    return this.authApi.register(data).pipe(
      tap((res: Result<AuthResponse>) => {
        if (res.isSuccess && res.data) 
            this.handleAuthSuccess(res.data);
        else
            throw new Error(res.error || 'Registration failed');
      }),
      catchError(err => {
        this.logout();
        return throwError(() => err);
      })
    );
  }

  getAccessToken() {
      return this.storage.get<string>('accessToken');
  }

  getRefreshToken() {
    return this.storage.get<string>('refreshToken');
  }

  private handleAuthSuccess(data: AuthResponse): void 
  {
    this.storage.set('accessToken', data.accessToken);
    this.storage.set('refreshToken', data.refreshToken);
    this.parseUserFromToken(data.accessToken);
    
    const userEmail = this._userEmail();
    if (userEmail) 
      this.storage.set('userEmail', userEmail);
  }

  private parseUserFromToken(accessToken: string): void
  {
    try {
      const decodedToken = this.jwtHelper.decodeToken(accessToken);
      
      this._userId.set(decodedToken.id || decodedToken.sub || '');
      this._userEmail.set(decodedToken.email || decodedToken.Email || '');
      
      
      this.storage.set('userId', this._userId());
      this.storage.set('userEmail', this._userEmail());
      
    } catch (error) {
      console.error('Error parsing token:', error);
      this.logout();
    }
  }

  logout(): void 
  {
    this.onLogout.emit();
    
    this.storage.remove('accessToken');
    this.storage.remove('refreshToken');
    this.storage.remove('userId');
    this.storage.remove('userEmail');
    this.storage.remove('REMEMBERED_EMAIL_KEY');
    
    this._userId.set('');
    this._userEmail.set('');
  }

  isAuthenticated(): boolean 
  {
   try {
      const accessToken = this.getAccessToken();
      if (!accessToken) 
        return false;
      
      const isTokenExpired = this.jwtHelper.isTokenExpired(accessToken);
      if (isTokenExpired) 
      {
        this.logout();
        return false;
      }
      
      return true;
    } 
    catch (err) {
      console.error('Invalid token:', err);
      return false;
    }
  }

  setRememberedEmail(email: string): void {
    this.storage.set('REMEMBERED_EMAIL_KEY', email);
  }

  clearRememberedEmail(): void {
    this.storage.remove('REMEMBERED_EMAIL_KEY');
  }

  getRememberedEmail(): string | null {
    return this.storage.get('REMEMBERED_EMAIL_KEY');
  }

  refreshToken(refreshToken: string): Observable<Result<AuthResponse>> {
    return this.authApi.refreshToken(refreshToken).pipe(
      tap((res: Result<AuthResponse>) => {
          if (res.isSuccess && res.data)
             this.handleAuthSuccess(res.data);
           else
              throw new Error(res.error || 'Token refresh failed');
      }),
      catchError(err => {
        this.logout();
        return throwError(() => err);
      })
    );
  }
  
}