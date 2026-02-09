import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { ErrorComponent } from '../../shared/components/error/error.component';

@Component({
  selector: 'app-error-layout',
  imports: [ ErrorComponent],
  templateUrl: './error-layout.component.html',
  styleUrl: './error-layout.component.css'
})
export class ErrorLayoutComponent {

  currentlang$!:Observable<string>;
  currentDir!:string;

  constructor(private store:Store<{lang:string}>) {
  
    this.currentlang$=this.store.select('lang');
    this.currentlang$.subscribe((lang)=>{this.currentDir=(lang=='ar'?'rtl':'ltr')});

  }
  
}

