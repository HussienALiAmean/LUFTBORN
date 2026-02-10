import { NgModule } from '@angular/core';
import { AsyncPipe, CommonModule } from '@angular/common';
import { AuthRoutingModule } from './auth-routing.module';
import { LoginComponent } from './pages/login/login.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { RegisterComponent } from './pages/register/register.component';
@NgModule({
  declarations: [LoginComponent, RegisterComponent],
  imports: [
    AuthRoutingModule,
    CommonModule,
    TranslateModule,
    ReactiveFormsModule,
    AsyncPipe,
    CommonModule,
    FormsModule,
    TranslateModule
  ],
  providers: []
})
export class AuthModule { }
