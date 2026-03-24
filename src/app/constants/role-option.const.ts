import { User, Users, UserStar } from 'lucide-angular';
import { RoleOption } from '../components/UI/employee-card/employee-card';

export const ROLE_OPTIONS: RoleOption[] = [
  {
    id: 'ROLE_EMPLOYEE',
    name: 'Employee',
    icon: User,
  },
  {
    id: 'ROLE_TEAM_LEAD',
    name: 'Team Lead',
    icon: Users,
  },
  {
    id: 'ROLE_ADMIN',
    name: 'Admin',
    icon: UserStar,
  },
];
