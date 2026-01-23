//Write a function tells if a given number is even or odd

const evenOdd = (a) =>{
    console.log(a%2);
    
    const remainder = (a%2);
    
    if(remainder === 0){
        console.log(a,' is even number');
        return "even"
    }else{
        console.log(a,' is odd number');
        return "odd"
    }
}

const evenOdd2 = (a) =>{
    //using turnary operator
    return a % 2 === 0 ? "even":"odd" 
}

// evenOdd(157);
// console.log("12 is",evenOdd(12));
// console.log("13 is",evenOdd(13));


console.log("13 is",evenOdd2(13));
console.log("12 is",evenOdd2(12));

