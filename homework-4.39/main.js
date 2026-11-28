const user = {
  name: "Sergei",
  age: 19,
  hobbys: {
    play1: "bascetball",
    play2: "voleyball",
  },
};

for (const key in user) {
  if (key === "hobbys") {
    for (const hobbyKey in user[key]) {
      console.log(user[key][hobbyKey]);
    }
  } else {
    console.log(user[key]);
  }
}

function isEmpty(object) {
  for (const key in object) {
    return false;
  }
  return true;
}

console.log(isEmpty(user));

const task = { title: 1, description: 32, isCompleted: "hello" };

function cloneAndModify(object, modifications) {
  const x = { ...object, ...modifications};
  return x;
}

for (const key in cloneAndModify(user, task)) {
  console.log(cloneAndModify(user, task)[key]);
}

const myObject = {
  method1() {
    console.log("Метод 1 вызван");
  },
  method2() {
    console.log("Метод 2 вызван");
  },
  property: "Это не метод",
};

function callAllMethods(obj) {
  for (const key in obj) {
    if (typeof obj[key] === "function") {
      obj[key]();
    }
  }
}

callAllMethods(myObject);
