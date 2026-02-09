import { createReducer, on } from "@ngrx/store";
import { langAction } from "./langAction";


const intialState= 'en';
export const langReducer =createReducer(intialState
                                       ,on(langAction,(state,actions)=>actions.lang));