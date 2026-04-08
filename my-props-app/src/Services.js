export const employees=[
    {id:1,name:"Shridhar",salary:1234},
    {id:2,name:"Sharad",salary:1222},
    {id:3,name:"prathmesh",salary:82738},
    {id:4,name:"tejas",salary:99999}

];

export const getEmployees = () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(employees), 500); 
  });
};
export const add=()=>3+4