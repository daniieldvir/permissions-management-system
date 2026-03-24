import { Component, input, output } from '@angular/core';
import { LogOut, LucideAngularModule } from 'lucide-angular';
import { Employee } from '../../../models/employee.model';
import { Button } from '../button/button';

@Component({
  selector: 'app-logged-in-user-info',
  imports: [LucideAngularModule, Button],
  templateUrl: './logged-in-user-info.html',
  styleUrl: './logged-in-user-info.scss',
})
export class LoggedInUserInfo {
  public user = input<Employee>();
  public logout = output<void>();

  public logOutIcon = LogOut;
}
