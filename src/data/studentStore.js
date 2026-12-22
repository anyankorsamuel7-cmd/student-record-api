// Creating a student data storage
const students = [      // In-Memory Data: students is an array containing student records.
    {
        id: 1, 
        name: "John Mensah",
        email: "john@gmail.com",
        course: "Chemical Engineering",
        level: 200
    },
    {
        id: 2, 
        name: "Ama Boateng",
        email: "ama@gmail.com",
        course: "Computure Science",
        level: 300
    },
    {
        id: 3, 
        name: "Kwame Asare",
        email: "kwame@gmail.com",
        course: "Civil Engineering",
        level: 100
    }
];

let nextId = 4;     // nextId determines the next available ID.
function generatedId(){     // generatedId() generates a new ID when a student is added.
    return nextId++;
}

module.exports = {      // module.exports makes the array and function available to other files
    students,
    generatedId
};