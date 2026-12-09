import type { Course } from "../../courses/types/course";
import type { Designation } from "./designation";

export interface Employee {
    empId: number;
    empName: string;
    dob: string;
    email: string;
    deptId: number; //department :Department; we are not embedding the department object here, just the id
    designation: Designation[]; 
   // conditional property to indicate if the employee is also a professor and has courses assigned to them
    courses?: Course[]; 
};