
import EmployeeList from "./features/employee/components/EmployeeList";
import { employees } from "./data/employees";

function App() {
    return (
        <div>
            <h1>Yellow Petal University</h1>
            <EmployeeList employees={employees} />
        </div>
    );
}

export default App;
