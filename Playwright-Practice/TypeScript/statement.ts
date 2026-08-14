// statement condtion
/*let browser="chromed"
  if (browser=="chrome") {
    console.log("launch the chrome browser");
  } else if (browser=="opera"){
    console.log("launch the opera browser");
  }else if (browser=="safari"){
    console.log("launch the safari browser"); 
  }else{
    console.log("launch the edge browser");  
  }*/

  // switch statement

  /*let browserName= "safari"
switch(browserName){

    case "edge":
        console.log("launch the edge browser");
        break;
    case "safari":
        console.log("launch the safari browser");
                break;
    case "chrome":
        console.log("launch the chrome browser");
        break;
    default :
        console.log("launch the opera browser");

}*/

//ternary operator
/*let a=2
// console.log((a>5)?"a is large": "a is small");
let result=((a>5 || a>1)?"a is large": "a is small")
console.log(result)*/

//assigment
let marks=60
  if (marks>90) {
    console.log("A");
  } else if (marks<90 && marks>80){
    console.log("B");
  }else if (marks<80 && marks>70){
    console.log("C");
  }else if (marks<70 && marks>50){
    console.log("D");
  }else{
    console.log("fail");  
  }