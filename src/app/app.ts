import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Employee, EmployeeModel } from './employee';
import { Product, ProductsService } from './products'; // <-- Injectable service

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements OnInit {
  protected readonly title = signal('Khristian Pradilla');

  public employees: EmployeeModel[] = [];
  public products: Product[] = [];

  constructor(
    private employeeService: Employee,
    private productsService: ProductsService   // <-- Inject the service
  ) {}

  ngOnInit(): void {
    this.employees = this.employeeService.getEmployees();
    this.products = this.productsService.getProducts();
  }
}
