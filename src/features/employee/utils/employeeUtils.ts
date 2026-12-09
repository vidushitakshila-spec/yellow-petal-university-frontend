

import { departments } from "../../../data/departments";
import type { Employee } from "../types/employee";



export function getDepartmentName(deptId: number): string {
    return departments.find(dept => dept.deptId === deptId)?.deptName ?? "Unknown Department";
}

export const filteredEmployees = (employees: Employee[], searchTerm: string) => {
    return employees.filter(employee => {
        return employee.empName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            employee.email.toLowerCase().includes(searchTerm.toLowerCase());
    });
};