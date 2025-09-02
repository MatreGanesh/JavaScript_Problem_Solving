//1. Hello World
function prompt(a) {
    console.log(a)
}
prompt('Hello World');


//2. Sum of Two Numbers
function sum(a, b) {
    const sum = a + b
    console.log('Sum is', sum)
}
// sum(2, 3);
// sum(2, -3);
// sum(2, 0.7);



//3. Calaculate the area of rectangle
function rectangleArea(length, width) {
    if (length <= 0) {
        throw new Error('Length should be a positive number')
    }
    if (width <= 0) {
        throw new Error('Width should be a positive number')
    }
    const area = length * width;
    console.log('Area of a rectangle is', area);
}
// rectangleArea(39, 29)
// rectangleArea(39, -29)
// rectangleArea(-39, 29)



//4. Even Or Odd
function checkEvenOrOdd(a) {

    // Method 1
    return a % 2 === 0 ? 'Even' : 'Odd';

    // Method 2
    if (a % 2 === 0) {
        console.log('Even')
    } else {
        console.log('Odd')
    }

    // Method 3
    const remainder = a % 2;

    if (remainder === 0) {
        console.log('Even');
    } else {
        console.log('Odd');
    }

}

// checkEvenOrOdd(32);
// checkEvenOrOdd(2371321);
// checkEvenOrOdd(0);
// checkEvenOrOdd(-13456);
// console.log(checkEvenOrOdd(53))



//5. Return Smallest Number
//  Method 1
function smallestNum1(a, b, c) {
    if (a < b && a < c) {
        return a
    }
    else if (b < a && b < c) {
        return b
    }
    else if (c < a && c < b) {
        return c
    }

    return a;
}

//Method 2
function smallestNum2(a, b, c) {
    let smallest = a;

    if (b < smallest) {
        smallest = b;
    }
    if (c < smallest) {
        smallest = c;
    }

    return smallest;
}
// console.log('Smallest Number is', smallestNum1(-10, 4, 8))
// console.log('Smallest Number is', smallestNum1(0, 0, 0))
// console.log('Smallest Number is', smallestNum1(4, 3, 6))
// console.log('Smallest Number is', smallestNum2('jadc', 3, 6))
// console.log('Smallest Number is', smallestNum2(3, 3, 6))
// console.log('Smallest Number is', smallestNum2(6, 1, 8))

//Method 3
const arr = [3, 9, 5, 8, 4, 7, 12, 6];
function Array(a, b) {
    return a - b;
}
// console.log('Array sort', arr.sort(Array))



//6. ReverseString
// Method 1
function reverseString(name) {
    if (typeof name !== 'string') {
        throw new Error('Only String are allowed!')
    }
    let result = '';
    for (let i = name.length - 1; i >= 0; i--) {
        // result = result + name[i];
        result += name[i];
    }

    return result;
}
// console.log(reverseString('Avinash'))
// console.log(reverseString('FullStack Development'));
// console.log(reverseString(123456));

// Method 2
function reverseString2(name) {

    const splitted = name.split('')
    const reverse = splitted.reverse()
    const result = reverse.join('')
    // console.log(result);

    const Reverse = name.split('').reverse().join('')
    console.log(Reverse);
}
// reverseString2('Bhushan')
// reverseString2(765432)



//7. Calculate the Factorial of a given number
// Method 1

function CalculateFactorial(inputNumber) {

    if (typeof inputNumber !== 'number') {
        throw new Error('Only Numbers are allowed')
    }
    if (inputNumber < 0) {
        throw new Error('Negative Numbers are allowed')
    }

    let result = 1;
    for (let i = 1; i <= inputNumber; i++) {
        // result = result * i;
        result *= i;
    }
    return result;

}
// console.log(CalculateFactorial(0));
// console.log(CalculateFactorial(4));
// console.log(CalculateFactorial(-44));
// console.log(CalculateFactorial('schjsd'));

// Method 2
function calculateFactoriaUsingRecursion(inputNum) {
    console.log('Input Number Calling', inputNum);
    if (inputNum < 0) {
        throw new Error('Input number should be greater than or equal to zero')
    }

    if (inputNum === 0 || inputNum === 1) {
        return 1;
    }

    return inputNum * calculateFactoriaUsingRecursion(inputNum - 1);
}
// console.log(calculateFactoriaUsingRecursion(0));
// console.log(calculateFactoriaUsingRecursion(4));
// console.log(calculateFactoriaUsingRecursion(-44));
// console.log(calculateFactoriaUsingRecursion('schjsd'));



//8. Find Year is lear year or not
// Method 1
function isLeapYear(year) {
    if (typeof year !== 'number') {
        throw new Error('Input should be a Number')
    }

    if (year % 4 === 0) {
        return true;
    }
    else {
        return false;
    }

}
// console.log("isLeapYear ", isLeapYear(2000));
// console.log("isLeapYear ", isLeapYear(2023));
// console.log("isLeapYear ", isLeapYear(2024));
// console.log("isLeapYear ", isLeapYear('sjdhc'));

// Method 2
function isLeapYear2(year) {
    if (typeof year !== 'number') {
        throw new Error('Input should be a Number')
    }

    if (year % 4 === 0) {
        return true;
    }

    return false;
}

// console.log("isLeapYear2 ", isLeapYear2(2001));


// Method 3
function isLeapYear3(year) {
    if (typeof year !== 'number') {
        throw new Error('Input should be a Number')
    }

    return year % 4 === 0;
}

// console.log("isLeapYear3 ", isLeapYear3(2000));
// console.log("isLeapYear3 ", isLeapYear3(2002));
// console.log("isLeapYear3 ", isLeapYear3(2005));


// 9. Sum of the digits of given Number
// Ex. 213 :- 2 + 1 + 3 = 6
// Method 1
function sumOfDigits(inputNum) {
    let sum = 0;

    if (inputNum < 1) {
        throw new RangeError('Input number must be positive number')
    }

    const numberToString = inputNum.toString();
    const splittedString = numberToString.split('');
    splittedString.forEach(num => {
        // console.log(parseInt(num))
        sum = sum + parseInt(num)
    })

    return sum;
}
// console.log('sumOfDigits:', sumOfDigits(456))
// console.log('sumOfDigits:', sumOfDigits('hjh'))

// Method 2
function sumOfDigits2(inputNum) {

    if (inputNum < 1) {
        throw new RangeError('Input number must be positive number')
    }

    let number = inputNum;
    let sumOfDigits = 0

    while (number > 0) {
        let lastDigit = number % 10;
        number = Math.floor(number / 10);
        sumOfDigits = sumOfDigits + lastDigit;
        console.log('Last Digit:', lastDigit, 'New Number:', number);
    }
    return sumOfDigits;
}
// console.log('sumOfDigits2:', sumOfDigits2(12))
// console.log('sumOfDigits2:', sumOfDigits2('hjh'))


// 10. Multiplication table for a given number up to a specified range / create a table
// Method 1
function multiplicationTable(tableOf, tableTill) {
    for (let i = 1; i <= tableTill; i++) {
        console.log(`${tableOf} * ${i} = `, i * tableOf)
    }
}
// console.log(multiplicationTable(2, 10));

// Method 2
function multiplicationTable2(tableOf, tableTill) {
    for (let i = tableOf; i <= tableOf * tableTill; i = i + tableOf) {
        console.log(`${tableOf} * ${i} = `, i)
    }
}
// console.log(multiplicationTable2(2, 10));
// console.log(multiplicationTable2(8, 20));