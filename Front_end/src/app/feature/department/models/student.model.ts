import { Department } from "./department.model";

export interface Student {
  id: string;
  fullName: string;
  departmentId: string;
  department?: Department;
}
