let mainindex = 0;

let twos = (a,b,g,i,f,o) =>{
    let array = [a,b,g,i,f,o];
    for(let x = 0; x < array.length; x++){
        if(array[x] > array[mainindex]){
            mainindex = x
        }
    }
    return array[mainindex]
}

console.log(twos(100, 50, 200))
console.log(twos(1, 2, 0))