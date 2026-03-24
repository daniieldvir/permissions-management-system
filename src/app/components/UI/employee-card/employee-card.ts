import { Component, input, output } from '@angular/core';
import { LucideAngularModule, LucideIconData } from 'lucide-angular';
import { RoleType } from '../../../types/role-type.type';

export interface RoleOption {
  id: RoleType;
  name: string;
  icon?: LucideIconData;
}

@Component({
  selector: 'app-employee-card',
  imports: [LucideAngularModule],
  templateUrl: './employee-card.html',
  styleUrl: './employee-card.scss',
})
export class EmployeeCard {
  public role = input.required<RoleOption>();
  readonly selected = output<RoleType>();

  select() {
    this.selected.emit(this.role().id);
  }
}
