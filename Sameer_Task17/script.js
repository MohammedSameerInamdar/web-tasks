// Promise-based divide function

// arrow function that returns a Promise
const divide = (a, b) => {
    return new Promise((resolve, reject) => {
        if (b === 0) {
            reject(new Error("Division by zero is not allowed."));
        } else {
            resolve(a / b);
        }
    });
};

// calls divide and handles the resolved or rejected Promise
const runCase = (a, b) => {
    console.log(`Dividing ${a} by ${b}...`);

    return divide(a, b)
        .then((result) => {
            console.log(`Result: ${result}`);
        })
        .catch((error) => {
            console.log(`Error: ${error.message}`);
        });
};

// dummy values for testing (5 cases)
const cases = [
    [10, 2],
    [10, 0],
    [25, 5],
    [7, 2],
    [9, 0]
];

// run the cases one after another so the output stays in order
const runAll = async () => {
    for (const [a, b] of cases) {
        await runCase(a, b);
    }
};

runAll();
