let count=0;
let num=1;
while (count<10){
    let square=num*num;
    if (square%2!==0){
        console.log(square);
        count++;
    }
    num++
}