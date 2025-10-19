import leftPad from "left-pad";
import { upperCase } from "upper-case";
import {appendFileSync}  from "fs";

//ex1
for(var i=0;i<15;i++)
{
    const text=leftPad("hello world",11+i);
    if(i%2==0){
        console.log(text)
    }
    else{
        console.log(upperCase(text));
    }
    appendFileSync("./ex1.txt",text+"\n");
}



