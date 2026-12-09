
import type { Employee } from "../types/employee";

interface EmployeeCardProps {
    employee: Employee;
}

function EmployeeCard({ employee }: EmployeeCardProps) {

    return (
        <div>
            <h3>{employee.empName}</h3>
            <p>{employee.email}</p>
            <p>Department ID: {employee.deptId}</p>
            <p>Designations: {employee.designation.join(", ")}</p>
            <p>Courses: {employee.courses ? employee.courses.map(course => course.courseName).join(", ") : "None"}</p>
        </div>
    );
}
export default EmployeeCard;