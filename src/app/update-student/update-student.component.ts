import { Component, OnInit } from '@angular/core';
import { StudentService } from '../student.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Students } from '../students';

@Component({
  selector: 'app-update-student',
  templateUrl: './update-student.component.html',
  styleUrls: ['./update-student.component.css']
})
export class UpdateStudentComponent implements OnInit{

   students:Students=new Students();
   message: string = '';

   constructor( private route: ActivatedRoute,
 private studentsService: StudentService,
 private router: Router
){

   }

     ngOnInit(): void {
    const studentid = Number(this.route.snapshot.paramMap.get('studentid'));
    this.studentsService.getStudentsById(studentid).subscribe(data => {
      this.students = data;
    });
  }

  updateStudentsdata() {
 this.studentsService.updatedata(this.students).subscribe({
      next: () => {
        this.message = 'Student updated successfully!';
        this.router.navigate(['/student']); 
      },
      error: err => {
        console.error(err); 
        this.message = 'Error while updating student.';
      }
    });
}




}
