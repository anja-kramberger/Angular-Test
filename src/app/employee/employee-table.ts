import { EmployeeService } from './employee.service';
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Employee } from './employee.model';
import { calculateSummary } from './employee-utils'; 
import 'chart.js/auto'


@Component({
  selector: 'employee-table',
  standalone: true,
  imports: [CommonModule], 
  providers: [EmployeeService, HttpClient],
  template: `
    <h2>Employees</h2>
     
    <table>
      <tr>
        <th>Name</th>
        <th>
            <div class="header-time-worked">
            Total Time Worked
            <button (click)="toggleSort()">
                Sort {{ sortDescending ? '↑ ' : '↓ ' }}
            </button>
            </div>
        </th>
      </tr>
      <tr *ngFor="let emp of employeeSummary"
          [style.backgroundColor]="emp.totalTime < 100 ? 'red' : 'white'">
        <td>{{ emp.name }}</td>
        <td>{{ emp.totalTime | number:'1.0-0' }} hrs</td>
      </tr>
    </table>
    `,
})

export class EmployeeTable {
  title = 'List of courses';
  employees: Employee[] = [];
  employeeSummary: { name: string; totalTime: number}[] = []
  sortDescending = true;
  
  constructor(private employeeService: EmployeeService) {}

 ngOnInit(): void {
    this.employeeService.getEmployees().subscribe(data => {
        this.employees = data;
        this.employeeSummary = calculateSummary(this.employees);
    })
    }

  sorting(){
    if(this.sortDescending){
        this.employeeSummary.sort((a,b) => b.totalTime - a.totalTime);
    }
    else{
        this.employeeSummary.sort((a, b) => a.totalTime - b.totalTime);
    }
  }

  toggleSort(){
    this.sortDescending = !this.sortDescending;
    this.sorting();
    }
  }
