//gteatest among three m=number
 let a=Number(prompt("enter first number a :"));
 let b=Number(prompt("enter second number b :"));
 let c=Number(prompt("enter third number :"));
 if(a>b){
    if(a>c){
        console.log(a, " = a is greater");
     }
     else 
       {console.log(c," = c is greater");
       }
}
else if(b>c){
     console.log(b," =  b is greater");
     }
     else {
         console.log(c," = c is greater");
   }
//------------------------------------------------------------------------------------------------------
//Student grading system
 let m1=Number(prompt("enter marks of student :"));
 if(m1<=100){
    if(m1>=90){
         console.log("student got A grade");

     }  
 }
 else if(m1<=89){
     if(m1>=80){
         console.log("student got B grade");
     }
 }
else if(m1<=79){
     if(m1>=70){
         console.log("student got C grade");
     }
 }
 else if(m1<=69){
     if(m1>=50){
         console.log("fail");
     }
 }
//-----------------------------------------------------------------------------
let age=Number(prompt("enter age :"));
if(age>60){
     console.log("senior citizen");
 }
 else
      if(age<=59){
            if(age>20)
             {
              console.log("aduult")
             }
             else if(age<=19)
                 {
                 if(age>13)
                    {
                       console.log("teenager");
                     }
                 else
                       console.log("child");
     }
  
 }
//jab bhi nested loop use krte ha to jo inner loop hota ha,
//  agr i/c usko ek abar terminate kr de to i/c inner loop value or itertion

