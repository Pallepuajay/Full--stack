import { Component } from '@angular/core';
import { TaskBoard } from './components/task-board/task-board';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TaskBoard],   // only this
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}