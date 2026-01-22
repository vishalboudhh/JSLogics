//Write a function that takes two number as input and print their sum

const sum = (a, b) => {
    if (a < 0 || b < 0) {
        console.log('Enter only positive numbers');
        return
    }
        let sum = a + b
        console.log("Sum of two number is ",sum);

    
}

sum(2, 8)