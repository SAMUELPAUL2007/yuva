let count=0;
let num=1;
while (count<10){
    let temp=num;
    let digits=temp.toString().length;
    let sum=0;

    while(temp>0){
        let digit=temp%10;
        sum+=math.pow(digit,digits);
        temp=math.floor(temp/10);
    }
    if(sum===num){
        console.log(num);
        count++;
        }
    num++;
    }
