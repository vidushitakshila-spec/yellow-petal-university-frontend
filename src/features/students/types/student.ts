//import type { Course } from "../../courses/types/course";
import type { StudentStatus } from "./studentStatus";

export interface Student {
    studentId: number;
    studName: string;
    dob: string;
    email: string;
    deptId: number; //department :Department; we are not embedding the department object here, just the id
    courseIds: number[];
    status: StudentStatus;
};