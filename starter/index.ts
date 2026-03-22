// NOTE: This code has not been converted to TypeScript yet
import * as arrays from "./utilities/arrays";
import * as numbers from "./utilities/numbers";
import * as strings from "./utilities/strings";

const numArr = [3, 4, 5, 6];
const wordArr = ['cat', 'dog', 'rabbit', 'bird'];
const arrSum = arrays.addArr(numArr);
const mixArr = arrays.concatArr(numArr, wordArr);
const myNum = ('15' as unknown) as number % 2; // const myNum = '15' % 2;
const five = parseInt('5'); 

// results of function calls
console.log(arrays.cut3(mixArr));
console.log(numbers.sum(arrSum, myNum));
console.log(strings.capitalize('the quick brown fox'));
console.log(numbers.multiply(five, 8)); //console.log(numbers.multiply('5', 8)); 
console.log(arrays.lgNum(mixArr));
