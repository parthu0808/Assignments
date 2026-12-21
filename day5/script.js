const student = [
    {
        id: 1,
        name: "Rahul Patil",
        email: "rahul@gmail.com",
        course: "MERN Stack",
        marks: 85,
        city: "Pune",
        isActive: true,
    },
    {
        id: 2,
        name: "Priya Sharma",
        email: "priya@gmail.com",
        course: "Java",
        marks: 92,
        city: "Mumbai",
        isActive: true,
    },
    {
        id: 3,
        name: "Amit Deshmukh",
        email: "amit@gmail.com",
        course: "Python",
        marks: 68,
        city: "Pune",
        isActive: false,
    },
    {
        id: 4,
        name: "Sneha Joshi",
        email: "sneha@gmail.com",
        course: "MERN Stack",
        marks: 75,
        city: "Nashik",
        isActive: true,
    },
    {
        id: 5,
        name: "Rohan Shinde",
        email: "rohan@gmail.com",
        course: "Java",
        marks: 55,
        city: "Mumbai",
        isActive: true,
    },
    {
        id: 6,
        name: "Neha Pawar",
        email: "neha@gmail.com",
        course: "Python",
        marks: 88,
        city: "Pune",
        isActive: true,
    }
];

  console.log(student);

let res=student.map((student) => {
    {
        return {
       name: student.name,
        email:student.email,
        course:student.course
    }
}});
console.log(res);

let res2=student.filter((student)=>{ return student.course==="MERN Stack"})
console.log(res2);

let res3=student.filter((student)=>{ return student.marks>75} )
console.log(res3);

let res4=student.find((student)=>{ return student.id==3 })
console.log(res4);

res5=student.sort((a,b)=> b.marks-a.marks)
console.log(res5)

res6=student.map((e)=>e.name.toUpperCase())
console.log(res6);





    




