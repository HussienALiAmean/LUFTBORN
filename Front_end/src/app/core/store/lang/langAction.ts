import { createAction, props } from "@ngrx/store";

export const langAction=createAction('changelang',props<{lang:string}>());