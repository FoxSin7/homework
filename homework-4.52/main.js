"use strict";

const users = [
  { name: "Alex", age: 24, isAdmin: false },
  { name: "Bob", age: 13, isAdmin: false },
  { name: "John", age: 31, isAdmin: true },
  { name: "Jane", age: 20, isAdmin: false },
];

users.push(
  { name: "Ann", age: 19, isAdmin: false },
  { name: "Jack", age: 43, isAdmin: true },
);

function getUserAverageAge(nameMass) {
  let sum = 0;

  nameMass.forEach(function (nameObj) {
    sum += nameObj.age;
  });
  return (sum /= nameMass.length);
}
console.log(getUserAverageAge(users));

// const isAdmintr = users.filter(function (user) {
//   if (user.isAdmin === true) {
//     return true;
//   }
// });
// console.log(isAdmintr);

function getAllAdmins(nameMass) {
  const usersAdmins = [];
  nameMass.forEach(function (obj) {
    if (obj.isAdmin === true) {
      usersAdmins.push(obj);
    }
  });
  return usersAdmins;
}
console.log(getAllAdmins(users));

function first(arr, n) {
  const mass = [];
  if (n <= 0) {
    return mass;
  } else if (n === undefined) {
    const aMass = arr.at(0);
    mass.push(aMass);
    return mass;
  } else {
    for (let i = 0; i < n && i < arr.length; i++) {
      const a = arr.at(i)
      mass.push(a)
    }
    return mass;
  }
}
console.log(first(users, 10));


// function ff(arr, n) {
//   const mass = [];
//   if (n === undefined) {
//     mass.push(arr.at(0))
//     return mass;
//   } else {
//     return arr.slice(0,n)
//   }
// }
// console.log(ff(users, 4));