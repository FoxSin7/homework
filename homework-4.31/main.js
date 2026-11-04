// function calculateFinalPrice(basePrise, percentDiscount, nalog) {
//   discountPrise = basePrise - (basePrise * percentDiscount) / 100;
//   return discountPrise + discountPrise * nalog;
// }
// console.log(calculateFinalPrice(100, 10, 0.2));

// задача 2
// function checkAccess (name, password) {
//   if (name == "admin" & password == 123456) {
//     return("«Доступ разрешён»");
//   } else {
//     return("«Доступ запрещён»");
//   }
// }
// console.log(checkAccess("admin", 123456));

// задача 3
// const getTimeOfDay = (oclock) => {
//   if (oclock >= 0 && oclock <= 5) {
//     return "Ночь";
//   } else if (oclock >= 6 && oclock <= 11) {
//     return "Утро";
//   } else if (oclock >= 12 && oclock <= 17) {
//     return "День";
//   } else if (oclock >= 18 && oclock <= 23) {
//     return "Вечер";
//   } else {
//     return "Некорректное время";
//   }
// };

// console.log(getTimeOfDay(111));


// задача 4 
function findFirstEven (start, end) {
  for (let i = start; i<= end; i++) {
    if (i %2 === 0) {
      return i; 
    }
  }
  return("Чётных чисел нет")
}

console.log(findFirstEven(11, 1));
