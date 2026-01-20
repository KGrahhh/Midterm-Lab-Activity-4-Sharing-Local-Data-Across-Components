import { Injectable } from '@angular/core';

export interface EmployeeModel {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class Employee {

  private employees: EmployeeModel[] = [
    {
      id: 101,
      firstname: 'Eldrin',
      lastname: 'Pineda',
      email: 'offsyde@hau.edu.ph',
    },
    {
      id: 102,
      firstname: 'Ed',
      lastname: 'Castillo',
      email: 'edCastillo@hau.edu.ph',
    },
    {
      id: 103,
      firstname: 'Micko',
      lastname: 'Alberto',
      email: 'mqalb@hau.edu.ph',
    },
    {
      id: 104,
      firstname: 'JM',
      lastname: 'Punsalan',
      email: 'jmPunsalanDDS@hau.edu.ph',
    }
  ];

  getEmployees(): EmployeeModel[] {
    return this.employees;
  }
}
