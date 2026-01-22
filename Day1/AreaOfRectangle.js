//Write a function that calculates and print the area of a rectangle given its length and width

const area = (l, w) => {
    if (l < 0 || w < 0) {
        console.log('Enter only positive numbers');
        return
    }
        let area = l * w
        console.log("The area of a rectangle is ",area);

    
}

area(2, 8)