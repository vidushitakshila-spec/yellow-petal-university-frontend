import type { Employee } from "../types/employee";

interface EmployeeListProps {
    employees: Employee[];
}

function EmployeeList({ employees }: EmployeeListProps) {
    return (
        <div>
            <h2>Employees</h2>
            {employees.map(employee => (
                <div key={employee.empId}>
                    <h3>{employee.empName}</h3>
                    <p>{employee.email}</p>
                    <p>Department ID: {employee.deptId}</p>
                    <p>Designations: {employee.designation.join(", ")}</p>

                    {employee.courses && (
                        <ul>
                            {employee.courses.map(course => (
                                <li key={course.courseId}>
                                    {course.courseName}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            ))}
        </div>
    );
}

export default EmployeeList;
