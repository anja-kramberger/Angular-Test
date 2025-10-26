import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EmployeeTable } from './employee/employee-table';
import { EmployeeChart } from './employee/employee-chart';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, EmployeeTable, EmployeeChart, HttpClientModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('employee-report');
}
