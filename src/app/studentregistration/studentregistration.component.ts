import { Component } from '@angular/core';
import { Students } from '../students';
import { StudentService } from '../student.service';

@Component({
  selector: 'app-studentregistration',
  templateUrl: './studentregistration.component.html',
  styleUrls: ['./studentregistration.component.css']
})
export class StudentregistrationComponent {

ss:Students=new Students();


constructor(private service:StudentService){
  
}

senddata(){
  this.service.postdata(this.ss).subscribe(
    res=>{
      alert('student added successfully');
      console.log('student added successfully');
      this.ss=new Students();
    },
    err =>{
      console.error(err);
    }
    
  )
}

  
}
