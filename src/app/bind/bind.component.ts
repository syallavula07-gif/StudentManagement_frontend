import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-bind',
  templateUrl: './bind.component.html',
  styleUrls: ['./bind.component.css']
})
export class BindComponent {

  constructor(private router:Router){

     

  }

//this data has to come from db
  name : String = "srinivas"


  location:string='hyd'


  // two way data binding

  username : String = " "


  goTo(){
    this.router.navigate(['/first']);
  }

}
