# JavaScript built-in functions and methods


## Built-in functions
Global function javascript provided it resides in the global container window of JS iteself

- `parseInt`: Converts a string into an integer if possible, and returns `NaN` if it cannot.
  ```js
  parseInt("67")
  ```
- `parseFloat`: Converts a string into a decimal number if possible, and returns `NaN` if it cannot.
  ```js
  parseFloat("6.7")
  ```
- `isNaN`: Checks whether a value is not a number.
  ```js
  isNaN("dog")
  ```
- `isFinite`: Checks whether a value is a finite number.
  ```js
  isFinite(67)
  ```
- `eval`: Runs valid JavaScript code written inside a string.
  ```js
  eval("6 + 7")
  ```

## Array methods
Built in methods that reisdes in the Array data type

- `push`: Appends new elements to the end of an array and returns the new length.
  ```js
  numbers.push(9)
  ```
- `pop`: Removes the last item in an array and returns it.
  ```js
  numbers.pop()
  ```
- `shift`: Removes the first item in an array and returns it.
  ```js
  numbers.shift()
  ```
- `unshift`: Adds elements to the beginning of an array.
  ```js
  numbers.unshift("number")
  ```
- `reverse`: Reverses the order of an array.
  ```js
  numbers.reverse()
  ```
- `some`: Returns `true` if at least one element matches the test.
  ```js
  numbers.some((el) => el === "number")
  ```
- `every`: Returns `true` if all elements pass the test.
  ```js
  numbers.every((el) => isNaN(el))
  ```
- `find`: Returns the first element that satisfies the callback, or `undefined` if none match.
  ```js
  numbers.find((el) => isNaN(el))
  ```
- `findIndex`: Returns the index of the first matching element, or `-1` if none match.
  ```js
  numbers.findIndex((el) => isNaN(el))
  ```
- `includes`: Returns `true` if the array contains a specific value.
  ```js
  numbers.includes(findNotNumber)
  ```
- `map`: Creates a new array with the results of calling a function on every element.
  ```js
  numbers.map(el => el + 'new')
  ```
- `filter`: Creates a new array with only the elements that pass the test.
  ```js
  numbers.filter(el => !isNaN(el))
  ```
- `concat`: Merges two or more arrays into a new array.
  ```js
  numbers.concat(newNumbersWithMap)
  ```
- `slice`: Returns a shallow copy of part of an array by index.
  ```js
  mergedArray.slice(4, 7)
  ```
- `reduce`: Reduces an array from left to right into a single value.
  ```js
  newNumbersWithMap.reduce((prev, curr) => prev + curr, "")
  ```
- `reduceRight`: Reduces an array from right to left into a single value.
  ```js
  newNumbersWithMap.reduceRight((prev, curr) => prev + curr, "")
  ```

## String methods
Built in methods that reisdes in the String data type

- `toUpperCase`: Converts all characters in a string to uppercase.
  ```js
  reducedFilteredArrayRTL.toUpperCase()
  ```
- `toLowerCase`: Converts all characters in a string to lowercase.
  ```js
  reducedFilteredArrayRTL.toLowerCase()
  ```
- `split`: Divides a string into an array of substrings based on a separator.
  ```js
  reducedFilteredArrayRTL.split('new')
  ```
- `join`: Combines all elements of an array into a single string.
  ```js
  splitString.join()
  ```
- `replace`: Replaces a matching substring or regex with new text.
  ```js
  joinSplit.replace(',', '#')
  ```
- `replaceAll`: Replaces all matching substrings with new text.
  ```js
  replaceComma.replaceAll('number', ' ')
  ```
- `trim`: Removes all leading and trailing spaces in a string.
  ```js
  replaceAllComma.trim()
  ```

## JSON methods
Built in methods that reisdes in the JSON and string data type

- `JSON.stringify`: Converts a JavaScript object into a JSON string, and `null, 2` formats it with two spaces of indentation.
  ```js
  JSON.stringify(orderData, null, 2)
  ```
- `JSON.parse`: Converts a JSON string back into a JavaScript object.
  ```js
  JSON.parse(prettyJson)
  ```
