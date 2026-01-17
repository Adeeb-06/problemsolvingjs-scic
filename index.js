const str = 'programming';

const reverseString = (s) => {
    return s.split('').reverse().join('');
}

// console.log(reverseString(str));

const vowels = ['a', 'e', 'i', 'o', 'u'];

const countVowels = (s) => {
    let count = 0;
    for(let char of s.toLowerCase()){
        if(vowels.includes(char)){
            count++;
        }
    }
    return count;
}

console.log(countVowels(str));

const isPlaindrome = (s) => {
    const reversed = reverseString(s);
    return s === reversed;
}

console.log(isPlaindrome('madama'));

let arr = [1, 2, 3, 4, 5, 6, 4, 5,2,4];

const maxInArray = (array) => {
    for(let i = 1; i < array.length; i++){
        if(array[0] < array[i]){
            array[0] = array[i];
        }
    }
    return array[0];
}

// console.log(maxInArray(arr));

const removeDuplicates = (array) => {
    return [...new Set(array)];
}

// console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5]));

const sumArray = (array) => {
    let sum = 0;
    for(let num of array){
        sum += num;
    }
    return sum;
}
console.log(sumArray(arr));

const evenInArray = (arr)=>{
    let result = [];
    for(let num of arr){
        if(num % 2 === 0){
            result.push(num);
        }
    }
    return result;
}

console.log(evenInArray(arr));

const capatilizeString = (s) => {
    
}

const factorial = (n) => {
    if(n === 0 || n === 1) return 1;
    return n * factorial(n - 1);
}