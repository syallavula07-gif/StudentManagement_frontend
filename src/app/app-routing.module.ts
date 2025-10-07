import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FirstComponent } from './first/first.component';
import { SecComponent } from './sec/sec.component';
import { ThrComponent } from './thr/thr.component';
import { BindComponent } from './bind/bind.component';
import { PracComponent } from './prac/prac.component';
import { StudentsListComponent } from './students-list/students-list.component';
import { StudentregistrationComponent } from './studentregistration/studentregistration.component';
import { UpdateStudentComponent } from './update-student/update-student.component';

const routes: Routes = [
  {path:'first',  component:FirstComponent},
  {path:'second', component:SecComponent},
  {path :'third' ,component:ThrComponent},
  {path : 'fourth' , component : BindComponent},
  {path : 'og', component : PracComponent},
  {path :'student' ,component:StudentsListComponent },
  {path:'studentreg',component:StudentregistrationComponent},
  {path:'updatestudent/:studentid',component:UpdateStudentComponent},
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
