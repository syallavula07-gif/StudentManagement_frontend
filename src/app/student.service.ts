import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Students } from './students';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private baseUrl='http://localhost:8080';

  constructor(private ht:HttpClient) { }

  getall():Observable<any>{
return this.ht.get<any>(`${this.baseUrl}/getall`);
  }
 
   postdata(students:Students):Observable<Students>{
    return this.ht.post<Students>(`${this.baseUrl}/add`,students);


   }

   getStudentsById(studentid: number): Observable<Students> {
 return this.ht.get<Students>(`${this.baseUrl}/get/${studentid}`);
 }

   updatedata(students:Students):Observable<Students>{
    return this.ht.put<Students>(`${this.baseUrl}/update/${students.studentid}`,students)

   }

   deleteStudent(studentid:number):Observable<void>{
    return this.ht.delete<void>(`${this.baseUrl}/delete/${studentid}`)
   }
  
}
