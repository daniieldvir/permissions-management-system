import { Component, input } from '@angular/core';
import { Employee } from '../../../models/employee.model';

@Component({
  selector: 'app-documents',
  imports: [],
  templateUrl: './documents.html',
  styleUrl: './documents.scss',
})
export class Documents {
  public employees = input.required<Employee[]>();
}
