// data/mapData.js
export const campusMap = {
    "Main Gate": [
        { node: "Library", weight: 4 },
        { node: "Cafeteria", weight: 2 },
        { node: "Auditorium", weight: 6 }
    ],
    "Library": [
        { node: "Main Gate", weight: 4 },
        { node: "Admin Block", weight: 1 },
        { node: "Lecture Hall 1", weight: 2 }
    ],
    "Cafeteria": [
        { node: "Main Gate", weight: 2 },
        { node: "Hostel", weight: 5 },
        { node: "Lecture Hall 1", weight: 3 }
    ],
    "Admin Block": [
        { node: "Library", weight: 1 },
        { node: "Hostel", weight: 3 },
        { node: "Placement Cell", weight: 2 }
    ],
    "Hostel": [
        { node: "Cafeteria", weight: 5 },
        { node: "Admin Block", weight: 3 },
        { node: "Sports Complex", weight: 4 }
    ],
    "Lecture Hall 1": [
        { node: "Library", weight: 2 },
        { node: "Cafeteria", weight: 3 },
        { node: "Lecture Hall 2", weight: 1 }
    ],
    "Lecture Hall 2": [
        { node: "Lecture Hall 1", weight: 1 },
        { node: "Auditorium", weight: 2 }
    ],
    "Auditorium": [
        { node: "Main Gate", weight: 6 },
        { node: "Lecture Hall 2", weight: 2 },
        { node: "Sports Complex", weight: 5 }
    ],
    "Placement Cell": [
        { node: "Admin Block", weight: 2 },
        { node: "Sports Complex", weight: 3 }
    ],
    "Sports Complex": [
        { node: "Hostel", weight: 4 },
        { node: "Auditorium", weight: 5 },
        { node: "Placement Cell", weight: 3 }
    ]
};
