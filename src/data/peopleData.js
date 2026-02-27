const basePeople = [
  {
    id: 1,
    name: "Ethan Lee",
    role: "IT Specialist",
    employeeNumber: 1001,
    image: "https://randomuser.me/api/portraits/men/11.jpg",
  },
  {
    id: 2,
    name: "Emily Baker",
    role: "Marketing Manager",
    employeeNumber: 1002,
    image: "https://randomuser.me/api/portraits/women/22.jpg",
  },
  {
    id: 3,
    name: "Michael Shaun",
    role: "Sales Director",
    employeeNumber: 1003,
    image: "https://randomuser.me/api/portraits/men/33.jpg",
  },
  {
    id: 4,
    name: "Liam Carter",
    role: "Product Designer",
    employeeNumber: 1004,
    image: "https://randomuser.me/api/portraits/men/44.jpg",
  },
  {
    id: 5,
    name: "Olivia Martin",
    role: "HR Manager",
    employeeNumber: 1005,
    image: "https://randomuser.me/api/portraits/women/55.jpg",
  },
  {
    id: 6,
    name: "Noah Wilson",
    role: "Backend Developer",
    employeeNumber: 1006,
    image: "https://randomuser.me/api/portraits/men/66.jpg",
  },
  {
    id: 7,
    name: "Sophia Anderson",
    role: "UI/UX Designer",
    employeeNumber: 1007,
    image: "https://randomuser.me/api/portraits/women/77.jpg",
  },
  {
    id: 8,
    name: "James Taylor",
    role: "QA Engineer",
    employeeNumber: 1008,
    image: "https://randomuser.me/api/portraits/men/88.jpg",
  },
  {
    id: 9,
    name: "Isabella Thomas",
    role: "Business Analyst",
    employeeNumber: 1009,
    image: "https://randomuser.me/api/portraits/women/99.jpg",
  },
  {
    id: 10,
    name: "Benjamin Harris",
    role: "DevOps Engineer",
    employeeNumber: 1010,
    image: "https://randomuser.me/api/portraits/men/21.jpg",
  },
  {
    id: 11,
    name: "Mia Clark",
    role: "Content Strategist",
    employeeNumber: 1011,
    image: "https://randomuser.me/api/portraits/women/31.jpg",
  },
  {
    id: 12,
    name: "Lucas Robinson",
    role: "Project Manager",
    employeeNumber: 1012,
    image: "https://randomuser.me/api/portraits/men/41.jpg",
  },
];

// 🔥 Auto generate remaining people till 100
const generatedPeople = Array.from({ length: 88 }, (_, index) => {
  const id = index + 13;

  return {
    id,
    name: `Employee ${id}`,
    role: "Software Engineer",
    employeeNumber: 1000 + id,
    image: `https://randomuser.me/api/portraits/men/${(id % 99) + 1}.jpg`,
  };
});

const people = [...basePeople, ...generatedPeople];

export default people;