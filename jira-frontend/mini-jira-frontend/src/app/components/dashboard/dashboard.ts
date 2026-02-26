import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone:true,
  imports:[CommonModule],
  templateUrl:'./dashboard.html',
  styleUrls:['./dashboard.css']
})
export class Dashboard{

 @Input() tasks:any[]=[];

 get todo(){
  return this.tasks.filter(t=>t.status==='TODO').length;
 }
 get progress(){
  return this.tasks.filter(t=>t.status==='IN_PROGRESS').length;
 }
 get done(){
  return this.tasks.filter(t=>t.status==='DONE').length;
 }
}