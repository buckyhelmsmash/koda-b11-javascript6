// BUILT IN FUNCTIONS

// parseInt convert string into integer if possible, if i'snt  return NaN
const parseIntVar = parseInt("67")
console.log(parseIntVar)

// parseFloat convert string into decimal if possible, if isn't return Nan
const parseFloatVar = parseFloat("6.7")
console.log(parseFloatVar)

// isNaN check if the value wheter a number or not
const isNanVar = isNaN("dog")
console.log(isNanVar)

// isFinite check if the value is finite or not
const isFiniteVar = isFinite(67)
console.log(isFiniteVar)

// eval runs a valid JS code in string
const evalVar = eval("6 + 7")
console.log(evalVar)



// BUILT IN METHODS

// Array
const numbers = [1, 5, 7, 90, 4, 3]

// push: Appends new elements to the end of an array, and returns the new length of the array. return the length after pushed
numbers.push(9)
console.log("numbers after pushed with '9'", numbers)

// pop: remove the last item in an array and return it
numbers.pop()
console.log("numbers after pop", numbers)

// shift: remove the first item in  an array and return it
numbers.shift()
console.log("numbers after shifted", numbers)

// unshift: add elements into the begining of an array
numbers.unshift("number")
console.log("numbers after unshift", numbers)

// reverse: reverse the orderof an array
numbers.reverse()
console.log("numbers after reversed", numbers)


// ARRAY METHODS

// 1. some: return true if at least one element match the test
const haveNumber = numbers.some((el) => el === "number")
console.log("have at least a 'number' element?", haveNumber)


// 2. every: return true if all element pass the test
const isAllNumber = numbers.every((el) => isNaN(el))
console.log("is all number?", isAllNumber)

// 3. find: return the first element that satisfy the callback or undefined
const findNotNumber = numbers.find((el) => isNaN(el))
console.log("element that isn't a number", findNotNumber)

// 4. findIndex: Returns the index of the first matching element (or -1)
const findIndexNotNumber = numbers.findIndex((el) => isNaN(el))
console.log("index of element that isn't a number", findIndexNotNumber)

// 5. includes: Returns true if the array contains a specific value.
const containsNumber = numbers.includes(findNotNumber)
console.log("includes 'number'?", containsNumber)


// 6. map: Creates a new array with the results of calling a function on every element
const newNumbersWithMap = numbers.map(el => el + 'new')
console.log("new Numbers with map", newNumbersWithMap)

// 7. filter: Creates a new array containing only elements that pass the test.
const filteredNumbers = numbers.filter(el => !isNaN(el))
console.log("filtered numbers", filteredNumbers)

// 8. Concat: create a new Merged two or more arrays into a new array.
const mergedArray = numbers.concat(newNumbersWithMap)
console.log("merged numbers", mergedArray)

// 9. slice: Returns a shallow copy of a portion of an array.
const sliceMerged = mergedArray.slice(4, 7)
console.log("sliced merged array from index 4 to 7", sliceMerged)

// 10. reduce: Reduces the array to a single accumulated value (left-to-right)
const reducedFilteredArray = newNumbersWithMap.reduce((prev, curr) => prev + curr, "")
console.log("reduce left to right filtered numbers", reducedFilteredArray)

// 11. reduceRight: Reduces the array to a single accumulated value (right-to-left)
const reducedFilteredArrayRTL = newNumbersWithMap.reduceRight((prev, curr) => prev + curr, "")
console.log("reduce right to left filtered numbers", reducedFilteredArrayRTL)


//  ==================STRING================

// 12. toUpperCase: Converts all characters in a string to uppercase.
console.log("uppercase RTL reduce", reducedFilteredArrayRTL.toUpperCase())

// 13. toLowerCase() – Converts all characters in a string to lowercase
console.log("lowercase the prev array", reducedFilteredArrayRTL.toLowerCase())

// 14. split: Divides a string into an array of substrings based on a separator.
const splitString = reducedFilteredArrayRTL.split('new')
console.log("split new", splitString)

// 15. join: ombines all elements of an array into a single new string
const joinSplit = splitString.join()
console.log("join", joinSplit)

// 16. replace: Replaces a matching substring or regex with new text.
const replaceComma = joinSplit.replace(',', '#')
console.log('replace comma with tag', replaceComma)

//  17/ replaceAll: replace all matching substring with new text
const replaceAllComma = replaceComma.replaceAll('number', ' ')
console.log("replace all 'number' with space", replaceAllComma)

// 18. trim: remove all leading and trailing whitspaces in a string
const trimSpace = replaceAllComma.trim()
console.log("trimmed space", trimSpace)


const orderData = {
  orderId: "ORD-2026-884",
  customer: {
    name: "Raka Pratama",
    isMember: true,
    points: 420
  },
  items: [
    { name: "Iced Matcha Latte", qty: 2, price: 32000 },
    { name: "Butter Croissant", qty: 1, price: 24000 }
  ],
  notes: null
};

// 19. JSON.stringify() — Convert JS object into a JSON string
// Pretty-printed version (2 spaces indentation)
const prettyJson = JSON.stringify(orderData, null, 2);
console.log("Pretty JSON:\n", prettyJson);

// 20. JSON.parse() — Convert JSON string back into a live JS object
const parsedOrder = JSON.parse(prettyJson);
console.log("Customer Name:", parsedOrder.customer.name); // "Raka Pratama"
console.log("First Item:", parsedOrder.items[0].name);    // "Iced Matcha Latte"
