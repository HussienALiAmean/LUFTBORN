import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { FooterComponent } from '../../shared/components/footer/footer.component';
import { HeaderComponent } from "../../shared/components/header/header.component";

@Component({
  selector: 'app-home-layout',
  imports: [RouterOutlet, FooterComponent, HeaderComponent],
  templateUrl: './home-layout.component.html',
  styleUrl: './home-layout.component.css'
})
export class HomeLayoutComponent {
  currentlang$!:Observable<string>;
  currentDir!:string;

  constructor(private store:Store<{lang:string}>) {
  
    this.currentlang$=this.store.select('lang');
    this.currentlang$.subscribe((lang)=>{this.currentDir=(lang=='ar'?'rtl':'ltr')});

  }
  
}