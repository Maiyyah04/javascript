function countEvenNumbers(arr) {
    return arr.filter(num => num % 2 === 0).length;
  }
 
  console.log(countEvenNumbers([1, 2, 3, 4, 5, 6])); 
  