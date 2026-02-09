import { Actions, createEffect, ofType } from '@ngrx/effects';
import { langAction } from './langAction';
import { Injectable } from '@angular/core';
import { tap } from 'rxjs';
import { StorageService } from '../../services/storage.service';
import { TranslateService } from '@ngx-translate/core';

@Injectable({ providedIn: 'root' })
export class LangEffects {
  SaveLanguage: any;
  constructor(private actions$: Actions ,private storageService: StorageService,private translate: TranslateService) {
      this.SaveLanguage = createEffect(
          () =>
            this.actions$.pipe(
              ofType(langAction),
              tap(action => {
                this.storageService.set( 'lang', action.lang);
                 this.translate.use(action.lang);

              })
            ),
          { dispatch: false }
        );
      }

  }

  


// import { inject, Injectable } from "@angular/core";
// import { Actions, createEffect, ofType } from "@ngrx/effects";
// import { tap } from "rxjs";
// import { langAction } from "./langAction";

// @Injectable()
// export   class LangEffects {
//   private actions$ = inject(Actions);

//   saveLanguage = createEffect(
//     () => this.actions$.pipe(
//       ofType(langAction),
//       tap(action => localStorage.setItem('lang', action.lang))
//     ),
//     { dispatch: false }
//   );
// }

