/* reverse string
given a string, return a new string with the reversed order of characters
reverse('apple') // returns 'elppa'
reverse('hello') // returns 'olleh'
reverse('Greetings!@') // returns '@sgniteerG'
*/

//Time complexity = O(n)
function reverse(word) {
    var reverseStr = '';

    for(var i = word.length - 1; i >= 0; i--) {
        reverseStr += word[i];
    }
    return reverseStr;
}

function callReverseFunc(word) {return word.split('').reverse().join('');}


console.log(reverse('apple')); // returns 'elppa'
console.log(reverse('hello')); // returns 'olleh'
console.log(reverse('Greetings!@')); // returns '@sgniteerG'


console.log(callReverseFunc('hello James')); // returns 'semaJ olleh'
console.log(callReverseFunc('apple')); // returns 'elppa'
console.log(callReverseFunc('Greetings!@')); // returns '@sgniteerG'