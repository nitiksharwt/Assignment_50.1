let numbers = [3, 23, 7, 17, 42, 9, 22, 4, 33, 88, 13, 27, 10, 64];

function oddNum(number) {
  let remainder = number % 2;
  return remainder !== 0;
}

function evenNum(number) {
  let remainder = number % 2;
  return remainder === 0;
}

function showOdd() {
  let isOdd = numbers.filter(oddNum);
  document.getElementById("result").innerHTML = isOdd;
}

function showEven() {
  let isEven = numbers.filter(evenNum);
  document.getElementById("result").innerHTML = isEven;
}