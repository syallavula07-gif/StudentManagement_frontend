import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FirstComponent } from './first/first.component';
import { SecComponent } from './sec/sec.component';
import { ThrComponent } from './thr/thr.component';
import { FouComponent } from './fou/fou.component';
import { BindComponent } from './bind/bind.component';
import { FormsModule } from '@angular/forms';
import { PracComponent } from './prac/prac.component';
import { StudentsListComponent } from './students-list/students-list.component';
import { HttpClientModule } from '@angular/common/http';
import { StudentregistrationComponent } from './studentregistration/studentregistration.component';
import { UpdateStudentComponent } from './update-student/update-student.component'


@NgModule({
  declarations: [
    AppComponent,
    FirstComponent,
    SecComponent,
    ThrComponent,
    FouComponent,
    BindComponent,
    PracComponent,
    StudentsListComponent,
    StudentregistrationComponent,
    UpdateStudentComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
