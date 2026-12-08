// src/data/students.ts

import type { Student } from "../features/students/types/student";

export const students: Student[] = [
    {
        id: 101,
        studName: "Aarav Sharma",
        dob: "2002-05-12",
        email: "aarav@example.com",
        departmentId: 1,
        courseIds: [101, 102],
        status: "ACTIVE"
    },
];