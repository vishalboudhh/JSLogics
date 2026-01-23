//Write a function that finds and print the smallest number among three given numbers


const findSmallest = (a, b, c) => {
    
    let arr = [a, b, c]

    const allNumber = arr.every(num => typeof num === 'number');

    if (!allNumber) {
        return "Err all given input should be number"
    }

    let small = arr[0];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] < small) {
            small = arr[i];
        }
    }
    return small;

}

// console.log("The smallest number in [1,2,3] is", findSmallest(1, 2, 3, 1));
// console.log("The smallest number in [2,1,3] is", findSmallest(2, 1, 3));
// console.log("The smallest number in [3,2,1] is", findSmallest(3, 2, 1));


// console.log("The smallest number in [2,8,9] is", findSmallest(2, 8, 9));
// console.log("The smallest number in [2,6,5] is", findSmallest(2, 6, 5));
// console.log("The smallest number in [3,2,1] is", findSmallest(3, 2, 1));
// console.log("The smallest number in [3,1,9] is", findSmallest(3, 1, 9));

console.log("The smallest number in [3,3,3] is", findSmallest(3, 3, 3));

