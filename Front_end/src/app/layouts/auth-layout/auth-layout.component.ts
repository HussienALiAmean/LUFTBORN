import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-auth-layout',
  imports: [RouterOutlet],
  templateUrl: './auth-layout.component.html',
  styleUrl: './auth-layout.component.css'
})
export class AuthLayoutComponent {
  currentlang$!:Observable<string>;
  currentDir!:string;

  constructor(private store:Store<{lang:string}>) {
  
    this.currentlang$=this.store.select('lang');
    this.currentlang$.subscribe((lang)=>{this.currentDir=(lang=='ar'?'rtl':'ltr')});

  }
}
