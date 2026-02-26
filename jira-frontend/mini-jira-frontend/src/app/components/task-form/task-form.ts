import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../services/task';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports:[CommonModule,FormsModule],   // ⭐ MUST
  templateUrl: './task-form.html',
  styleUrls: ['./task-form.css']
})
export class TaskForm {

  @Output() taskAdded = new EventEmitter<any>();

  task:any={
    title:'',
    description:'',
    status:'TODO',
    assignee:'',
    priority:'MEDIUM',
    dueDate:''
  };

  constructor(private service:TaskService){}

  submit(){
    this.service.createTask(this.task).subscribe(res=>{
      alert("Task Added");
      this.taskAdded.emit(res);
    });
  }
}