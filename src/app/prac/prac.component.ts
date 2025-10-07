import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-prac',
  templateUrl: './prac.component.html',
  styleUrls: ['./prac.component.css']
})
export class PracComponent {

  constructor(private og:Router){

  }

name:String='Ojass Gambheera'

myme : String=" "


omi(){
  this.og.navigate(['/second']);
}

}

