import { EmployeeService } from './employee.service';
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Employee } from './employee.model';
import { calculateSummary } from './employee-utils'; 
import { BaseChartDirective } from 'ng2-charts';
import 'chart.js/auto'


@Component({
  selector: 'employee-chart',
  standalone: true,
  imports: [CommonModule,BaseChartDirective],
  providers: [EmployeeService, HttpClient],
  template: `
    <h2>Time Worked per Employee</h2>
    <canvas baseChart
        [data]="pieChartData"
        [type]="pieChartType"
        [options]="pieChartOptions">
    </canvas>
    `,
})

export class EmployeeChart {
  title = 'List of courses';
  employees: Employee[] = [];
  employeeSummary: { name: string; totalTime: number}[] = []
  pieChartData = {
  labels: [] as string[],
  datasets: [
    {
      data: [] as number[],
      backgroundColor: [] as string[]
    }
  ] as { data: number[], backgroundColor: string[] }[]
};
  
  pieChartType: 'pie' = 'pie';
  pieChartOptions = {
    responsive: true,
    //maintainAspectRatio: true,
    plugins: {
      legend: { position: 'bottom' as const }
    }
  };
  
 constructor(private employeeService: EmployeeService) {}

 ngOnInit(): void {
    this.employeeService.getEmployees().subscribe(data => {
        this.employees = data;
        this.employeeSummary = calculateSummary(this.employees);
        this.updatePieChart();
    })
    }

    populateChart() {
    this.pieChartData.labels = this.employeeSummary.map(e => e.name);
    this.pieChartData.datasets[0].data = this.employeeSummary.map(e => e.totalTime);
    this.pieChartData.datasets[0].backgroundColor = this.employeeSummary.map(() => this.getRandomColor());
  }
  getRandomColor(): string {
    const r = 110 + Math.floor(Math.random() * 136);
    const g = 100 + Math.floor(Math.random() * 136);
    const b = 110 + Math.floor(Math.random() * 136);
    return `rgb(${r}, ${g}, ${b})`;
  }

  updatePieChart() {
  const labels = this.employeeSummary.map(e => e.name);
  const data = this.employeeSummary.map(e => e.totalTime);
  const backgroundColor = this.employeeSummary.map(() => this.getRandomColor());


  this.pieChartData = {
    labels: labels,
    datasets: [
      {
        data: data,
        backgroundColor: backgroundColor
      }
    ]
  };
  }
}
