console.log("Hello, world!");
console.log(42);
console.log(5 + 3 + 8);
console.log(5 + 3 + '8'); // outputs "88" because of string concatenation

let a = 35;

if (a < 50) {
    console.log("Fail");
} 
else if (a >= 50 && a < 60) {
    console.log("B");
} 
else if (a >= 60 && a < 70) {
    console.log("B+");
} 
else if (a >= 70 && a < 80) {
    console.log("A");
} 
else if (a >= 80 && a < 90) {
    console.log("A+");
} 
else if (a >= 90 && a <= 100) {
    console.log("O");
}


for(let i = 1; i <= 5; i++) {
    let a="";
    for(let j = 1; j <= i; j++) {
        a+="* ";
    }
    console.log(a);
}


const outerFunction = (outerVariable) => {
    const innerFunction = (innerVariable) => {
        console.log("Outer Variable", outerVariable);
        console.log("inner variable:", innerVariable);
    }
    innerFunction(5);
}

const callbackhell = () => {
    setTimeout(() => {
       console.log(5);
       setTimeout(() => {
        console.log(4);
        setTimeout(() => {
            console.log(3);
            setTimeout(() => {
        console.log(2);
        setTimeout(() => {
            console.log(1);
        }, 1000);
       }, 1000); 
            }, 1000); 
       }, 1000); 
    }, 1000);
}

const delay = (value, time) => {
  return new Promise(resolve => {
    setTimeout(() => {
      console.log(value);
      resolve();
    }, time);
  });
};

delay(3, 1000)
  .then(() => delay(2, 1000))
  .then(() => delay(1, 1000));

const promiseexample = () => {
    return new Promise((resolve,reject) => {
        let condition = true;
        if(condition){
            resolve('Promise resolved successfully');
        }else{
            reject('Promise rejected');
        }
    });
}
 promiseexample().then((message) => {
    console.log(message);
 }).then(() => {
    console.log('This is second then block');
 }).catch((error) => {
    console.log(error);
 });



 const example=async() => {
    try{
        let res=await fetch('https://jsonplaceholder.typicode.com/todos/1');
        console.log(res);
        let data=await res.json();
        console.log(data);

    }
    catch(error){
        console.log("error",error);
    }
    
 }

 example();