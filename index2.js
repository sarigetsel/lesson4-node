import colors from "colors";
import {readFileSync}  from "fs";
//5.2
const arrColor=["green","red","blue","yellow","gray"]

const data=readFileSync("./ex2.txt","utf8");
const products=data.split("\n");

for(let i=0;i<products.length;i++){
    console.log(colors[arrColor[i]](products[i]));
}

colors.setTheme({
    myTheme: ['green', 'underline'] 
  });
  
  console.log(colors.myTheme("זה טקסט עם theme ירוק וקו תחתון"));


