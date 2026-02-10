import { ApplicationConfig, importProvidersFrom, inject, provideAppInitializer, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { authConfig } from './core/confige/auth.config';
import { provideAuth } from 'angular-auth-oidc-client';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptors, withInterceptorsFromDi } from '@angular/common/http';
import { JWT_OPTIONS, JwtHelperService } from '@auth0/angular-jwt';
import { LoadingInterceptor } from './core/interceptors/loading.interceptor';
import { ErrorInterceptor } from './core/interceptors/error.interceptor';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { provideStore, Store } from '@ngrx/store';
import { langAction } from './core/store/lang/langAction';
import { langReducer } from './core/store/lang/langReducer';
import { provideEffects } from '@ngrx/effects';
import { LangEffects } from './core/store/lang/langEffect';
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';
import { AuthInterceptor } from './core/interceptors/auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
              provideZoneChangeDetection({ eventCoalescing: true })
            , provideRouter(routes)
            , provideAuth({ config: authConfig })  
            , provideStore({lang:langReducer})
            , provideEffects([LangEffects])
            , importProvidersFrom(TranslateModule.forRoot({  fallbackLang: 'en'}) )
            , ...provideTranslateHttpLoader({ prefix: './i18n/', suffix: '.json' })
            , provideAppInitializer(() => { const translate = inject(TranslateService);
                                            const store = inject(Store);
                                            const Storedlanguage=localStorage.getItem('lang')??'"en"'
                                            const savedLang =  JSON.parse(Storedlanguage) ;
                                            translate.use(savedLang);
                                            store.dispatch(langAction({ lang: savedLang }));
                                            return translate.use(savedLang).toPromise();
                                          })
            , provideHttpClient(withInterceptorsFromDi())
            , {provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true}
            , {provide: HTTP_INTERCEPTORS, useClass: LoadingInterceptor, multi: true}
            // , {provide: HTTP_INTERCEPTORS,  useClass: ErrorInterceptor, multi: true }
            , { provide: JWT_OPTIONS, useValue: JWT_OPTIONS },JwtHelperService

            ]
};
