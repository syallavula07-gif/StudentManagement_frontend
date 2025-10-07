import { Component, OnInit } from '@angular/core';
import { StudentService } from '../student.service';
import { Students } from '../students';

@Component({
  selector: 'app-students-list',
  templateUrl: './students-list.component.html',
  styleUrls: ['./students-list.component.css']
})
export class StudentsListComponent implements OnInit{

  students:Students[]=[];

 constructor(private service:StudentService){

 }
  ngOnInit(): void {
    this.getStudentsdata();
  }

 getStudentsdata(){

  return this.service.getall().subscribe(

    (data:Students[])=>{

      this.students=data;

      console.log(this.students);
    },

    (error)=>{

      console.error('Getting Error');
    }

  )

 }
 deleteStudent(studentid: number) {
    if (confirm('Are you sure you want to delete this student?')) {
      this.service.deleteStudent(studentid).subscribe(
        () => {
          console.log(`Student with ID ${studentid} deleted successfully.`);
          this.getStudentsdata();
        },
        (error) => {
          console.error('Error deleting student:', error);
        }
      );
    }
  }

 }


