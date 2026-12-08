import type { Course } from "../../courses/types/course";
import type { Department } from "../../departments/types/department";
import type { StudentStatus } from "./studentStatus";

export interface Student {
    studentId: number;
    studName: string;
    dob: string;
    email: string;
    department: Department;
    courses: Course[];
    status: StudentStatus;
};