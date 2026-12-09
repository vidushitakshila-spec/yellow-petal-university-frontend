

import { departments } from "../../../data/departments";

export function getDepartmentName(deptId: number): string {
    return departments.find(dept => dept.deptId === deptId)?.deptName ?? "Unknown Department";
}