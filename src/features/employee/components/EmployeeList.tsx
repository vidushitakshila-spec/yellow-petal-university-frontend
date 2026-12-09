import type { Employee } from "../types/employee";
import EmployeeCard from "./EmployeeCard";


interface EmployeeListProps {
    employees: Employee[];
}

function EmployeeList({ employees }: EmployeeListProps) {
    return (
        <div>
            <h2>Employees</h2>  //That's component reusability. One component, many employee records.
            {employees.map(employee => ( <EmployeeCard key={employee.empId} employee={employee} />))} 
        </div>
    );
}

export default EmployeeList;
