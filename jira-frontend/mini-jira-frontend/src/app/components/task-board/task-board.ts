import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../services/task';
import { Task } from '../../models/task';
import { TaskForm } from '../task-form/task-form';
import { Dashboard } from '../dashboard/dashboard';

@Component({
  selector: 'app-task-board',
  standalone: true,
  imports: [CommonModule, FormsModule, TaskForm, Dashboard],
  templateUrl: './task-board.html',
  styleUrls: ['./task-board.css']
})
export class TaskBoard implements OnInit {

  tasks: Task[] = [];
  todo: Task[] = [];
  inProgress: Task[] = [];
  done: Task[] = [];

  showForm = false;

  // 🔥 Edit feature variables
  editMode = false;
  selectedTask: Task = {} as Task;

  constructor(private service: TaskService) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks() {
    this.service.getAllTasks().subscribe({
      next: (data) => {
        this.tasks = data;
        this.filterTasks();
      },
      error: (err) => {
        console.error('Error loading tasks', err);
      }
    });
  }

  filterTasks() {
    this.todo = this.tasks.filter(t => t.status === 'TODO');
    this.inProgress = this.tasks.filter(t => t.status === 'IN_PROGRESS');
    this.done = this.tasks.filter(t => t.status === 'DONE');
  }

  changeStatus(task: Task, status: any) {
    task.status = status;
    this.service.updateTask(task.id!, task)
      .subscribe(() => this.loadTasks());
  }

  deleteTask(id: number) {
    this.service.deleteTask(id)
      .subscribe(() => this.loadTasks());
  }

  onTaskAdded(task: any) {
    this.showForm = false;
    this.loadTasks();
  }

  // 🔥 Edit functions
  editTask(task: Task) {
    this.selectedTask = { ...task }; // clone object
    this.editMode = true;
  }

  updateTask() {
    this.service.updateTask(this.selectedTask.id!, this.selectedTask)
      .subscribe(() => {
        this.editMode = false;
        this.loadTasks();
      });
  }
}