import type { Designation } from "../features/employee/types/designation";
import type { Employee } from "../features/employee/types/employee";
export type { Designation };

/* export interface Employee {
    empId: number;
    empName: string;
    dob: string;
    email: string;
    deptId: number;
    designation: Designation[];
    courses?: Course[];
} */

export const employees: Employee[] = [
    {
        empId: 201,
        empName: "Dr. Siddharth Menon",
        dob: "1982-04-18",
        email: "siddharth.menon@example.com",
        deptId: 1001,
        designation: ["PROFESSOR", "HEAD_OF_DEPARTMENT"],
        courses: [
            {
                courseId: 102,
                courseName: "Data Structures and Algorithms",
                courseCode: "CS102",
                description: "Study fundamental data structures and algorithms.",         
            },
        ],
    },
    {
        empId: 202,
        empName: "Kavita Deshmukh",
        dob: "1990-09-12",
        email: "kavita.deshmukh@example.com",
        deptId: 1001,
        designation: ["ASSISTANT_PROFESSOR"],
        courses: [
            {
                courseId: 101,
                courseName: "Introduction to Programming",
                courseCode: "CS101",
                description: "Learn the basics of programming using Python.",       
            },
        ],
    },
    {
        empId: 203,
        empName: "Rajeshwari Iyer",
        dob: "1987-01-25",
        email: "rajeshwari.iyer@example.com",
        deptId: 1005,
        designation: ["ADMIN_OFFICER"],
    },
    {
        empId: 204,
        empName: "Dr. Arvind Subramanian",
        dob: "1978-11-08",
        email: "arvind.s@example.com",
        deptId: 1002,
        designation: ["PROFESSOR", "HEAD_OF_DEPARTMENT"],
        courses: [
            {
                courseId: 105,
                courseName: "Calculus I",
                courseCode: "MATH101",
                description: "Cover limits, derivatives, continuity, and applications of differentiation.",           
            },
        ],
    },
    {
        empId: 205,
        empName: "Pooja Chaturvedi",
        dob: "1992-06-30",
        email: "pooja.chaturvedi@example.com",
        deptId: 1002,
        designation: ["LECTURER"],
        courses: [
            {
                courseId: 106,
                courseName: "Linear Algebra",
                courseCode: "MATH201",
                description: "Study vector spaces, matrices, determinants, eigenvalues, and linear transformations.",          
            },
        ],
    },
    {
        empId: 206,
        empName: "Dr. Harpreet Gill",
        dob: "1980-03-14",
        email: "harpreet.gill@example.com",
        deptId: 1003,
        designation: ["PROFESSOR", "HEAD_OF_DEPARTMENT"],
        courses: [
            {
                courseId: 107,
                courseName: "Classical Mechanics",
                courseCode: "PHYS101",
                description: "Examine Newton's laws, kinematics, energy, momentum, and rotational dynamics.",            
            },
        ],
    },
    {
        empId: 207,
        empName: "Nikhil Bansal",
        dob: "1989-12-02",
        email: "nikhil.bansal@example.com",
        deptId: 1003,
        designation: ["ASSISTANT_PROFESSOR"],
        courses: [
            {
                courseId: 108,
                courseName: "Electromagnetism",
                courseCode: "PHYS202",
                description: "Understand electric fields, magnetic fields, Gauss's law, and Maxwell's equations.",  
            },
        ],
    },
    {
        empId: 208,
        empName: "Sunita Chatterjee",
        dob: "1985-07-19",
        email: "sunita.chatterjee@example.com",
        deptId: 1005,
        designation: ["ADMIN_OFFICER"],
    },
    {
        empId: 209,
        empName: "Dr. Farhan Siddiqui",
        dob: "1981-10-11",
        email: "farhan.siddiqui@example.com",
        deptId: 1004,
        designation: ["PROFESSOR", "HEAD_OF_DEPARTMENT"],
        courses: [
            {
                courseId: 109,
                courseName: "Principles of Microeconomics",
                courseCode: "ECON101",
                description: "Analyze supply and demand, market structures, consumer behavior, and pricing.",              
            },
        ],
    },
    {
        empId: 210,
        empName: "Ankita Sen",
        dob: "1994-02-27",
        email: "ankita.sen@example.com",
        deptId: 1004,
        designation: ["LECTURER"],
        courses: [
            {
                courseId: 110,
                courseName: "Organizational Behavior",
                courseCode: "BUS210",
                description: "Investigate leadership, team dynamics, motivation, and workplace culture.",              
            },
        ],
    },
];