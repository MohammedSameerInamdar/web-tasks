# Promise-based Divide Function

A JavaScript arrow function that divides two numbers and returns a Promise.

## Files
- `index.html` - page that loads the CSS and JS
- `style.css` - simple styling
- `script.js` - the divide function and test cases

## How it works
- `divide(a, b)` is an arrow function that returns a Promise
- If `b` is 0, the Promise is rejected with the error "Division by zero is not allowed."
- Otherwise, the Promise is resolved with `a / b`
- `.then()` handles the result and `.catch()` handles the error
- 5 test cases are run: (10, 2), (10, 0), (25, 5), (7, 2), (9, 0)

## Output
Open the page, press F12 and check the Console tab:

```
Dividing 10 by 2...
Result: 5
Dividing 10 by 0...
Error: Division by zero is not allowed.
...
```
