//  console.log("Name: Bhu
// 
// vana");
//  console.log(25)
// console.log("true");

// const a=15;

// console.log("a:", a);

// // a=20;

// {
//     const b = 20;
//     console.log(b);
// }
// //console.log(b);

// {
//     var c = 30;
//     console.log(c);
// }
// console.log(c);

// let d = 40;
// console.log(d);

// d="nee";
// console.log(d);

// d=45
// console.log(d);

// d=3.4
// console.log(d);

// d=true
// console.log(d);

// var e = 50;
// console.log(e);
// e="hello";
// console.log(e);
// e=60;
// console.log(e);
// e=false
// console.log(e);


// console.log("-----DO-WHILE LOOP------");
// let i= 0;

// do{
//     console.log(i);
//     i++;
// } while(i<=5)


//     let j= 5;

// do{
//     console.log(j);
//     j++;
// } while(j<5)

let arr=[10,"nick",true,40,50];
console.log(arr);

for(let x of arr){
    console.log(x);
}

console.log("-----object------");
let obj={
    "key":"value",
    "name":"nick",
    "name":"Bhuvana",
    "age":25,
    "city":"delhi"   
}
for(let x in obj){
    console.log(x);
    console.log(x + " : " + obj[x]);
}