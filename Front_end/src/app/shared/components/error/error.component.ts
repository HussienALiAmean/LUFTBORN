import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-error',
  templateUrl: './error.component.html',
  styleUrls: ['./error.component.css'],
  standalone: true,
  imports: [TranslateModule,CommonModule,FormsModule]
})
export class ErrorComponent  {

  constructor(private store:Store<{lang:string}>) {
   }

  goBack(): void {
    window.history.back();
  }

}