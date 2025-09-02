//1. Find the maximum element in an array of numbers.
// Method 1
function findBigNum(arrOfNum) {

    if (!arrOfNum || arrOfNum.length === 0) {
        throw new Error('We need some numbers in the array!')
    }

    let bigestNumber = arrOfNum[0]
    for (let i = 0; i < arrOfNum.length; i++) {
        if (arrOfNum[i] > bigestNumber) {
            bigestNumber = arrOfNum[i]
        }
        // console.log(arrOfNum[i])
    }
    return bigestNumber;
}
// console.log("findBigNumOfArr :", findBigNum([2, 3, 4, 9]))
// console.log("findBigNumOfArr :", findBigNum([2, 8, 1, 8]))
// console.log("findBigNumOfArr :", findBigNum([]))
// console.log("findBigNumOfArr :", findBigNum(null))


// Method 2
function findMaxNum(num) {
    const maxNum = Math.max(...num);
    return maxNum;
}
// console.log("findMaxNumInArr ", findMaxNum([4, 2, 7, 4, 3]))



// 2. Check if a string is palindroma or not
//Palindroma means same word is read left to right or right to left is same
// Ex: madam / level
//Method 1
function isPalindroma(inputString) {
    const straight = inputString;

    const reverseString = inputString.split('').reverse().join('');

    if (straight === reverseString) {
        return true;
    }
    return false;
}
// console.log("isPalindroma :", isPalindroma('Madam'))
// console.log("isPalindroma :", isPalindroma('level'))
// console.log("isPalindroma :", isPalindroma('Ganesh'))


//Method 2
function isPalindroma2(inputString) {

    for (let i = 0; i <= inputString.length / 2; i++) {
        if (inputString[i] !== inputString[inputString.length - 1 - i]) {
            return false
        }
        // console.log('i is', i);
        // console.log(inputString.length - 1 - i);
        // console.log(inputString[i], inputString[inputString.length - 1 - i])
    }
    return true
}
// console.log("isPalindroma2 :", isPalindroma2('Madam'))
// console.log("isPalindroma2 :", isPalindroma2('level'))
// console.log("isPalindroma2 :", isPalindroma2('Ganesh'))




// 3. Raising a given number to a specified power of (Base or Exponent)
// Method 1
function raiseToPower(base, exponent) {
    return base ** exponent
}
// console.log("raiseToPower ", raiseToPower(2, 4));


// Method 2
function exponentPower(base, exponent) {

    if (base < 0 || exponent < 0) {
        throw new Error('Input must be a positive number')
    }

    let result = 1;
    for (let i = 1; i <= exponent; i++) {
        result = result * base;
    }
    return result

}
// console.log("exponentPower ", exponentPower(3, 2));



// 4. Cound and Print the number of Vowels and Consonants in a given string.
function calculateVowelAndConsonants(inputString) {

    inputString = inputString.toLowerCase();

    const vowels = 'aeiou';
    const consonants = 'bcdfghjklmnpqrstvwxyz';

    let vowelCount = 0;
    let consonantCount = 0;

    for (let i = 0; i < inputString.length; i++) {

        if (vowels.includes(inputString[i])) {

            console.log(inputString[i], '- Vowels')

            vowelCount++;

        }
        else if (consonants.includes(inputString[i])) {

            console.log(inputString[i], '- Consonants')
            consonantCount++

        }
        // console.log(inputString[i]);
    }

    return { vowelCount, consonantCount }
}
// console.log(calculateVowelAndConsonants("Hello World"));



// 5. Write a function that finds all the factors of a given numbers.
//Means reaminder is zero (0);
//Ex: 4 is devided by 1,2,4 but not 3;
function factorialRemainder(remainder, factor) {

}
console.log(factorialRemainder(4, 3));