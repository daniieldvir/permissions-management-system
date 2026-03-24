import { JsonPipe } from '@angular/common';
import { Component, computed, input, signal } from '@angular/core';
import { PERMISSION_BUTTONS } from '../../constants/permission-button.const';
import { Employee } from '../../models/employee.model';
import { Button } from '../UI/button/button';
import { Documents } from './documents/documents';
import { MyTeam } from './my-team/my-team';
import { Reports } from './reports/reports';
import { Salary } from './salary/salary';

@Component({
  selector: 'app-permission-dashboard',
  imports: [Button, MyTeam, Documents, Reports, Salary, JsonPipe],
  templateUrl: './permission-dashboard.html',
  styleUrl: './permission-dashboard.scss',
})
export class PermissionDashboard {
  public currentUser = input<Employee | null>();
  public employeesForLoggedInUser = input.required<Employee[]>();

  public selectedButton = signal<string>('');
  public permissionButtons = PERMISSION_BUTTONS;

  public filteredPermissionButtons = computed(() => {
    if (!this.currentUser()) return [];
    return PERMISSION_BUTTONS.filter((btn) => btn.roles.includes(this.currentUser()!.roleId));
  });

  public activeButton = computed(() => {
    const buttons = this.filteredPermissionButtons();
    if (this.selectedButton()) return this.selectedButton();
    return buttons[0]?.label ?? '';
  });

  public selectButton(buttonLabel: string) {
    this.selectedButton.set(buttonLabel);
  }
}
