let a=parseInt(prompt("enter 1st value"))
let b=parseInt(prompt("enter 2nd value"))
let c=parseInt(prompt("enter 3rd value"))
let d=parseInt(prompt("enter 4th value"))


if(a>b && b>c &&c>d)
    document.writeln(a+ " is bigger")
else if(b>c && c>d)
   document.writeln (b+   " is bigger")
else if(c>d)
    document.writeln(c+ " is bigger")
else
    document.writeln(d+ " is bigger")


/*let a=5;
let b=6;
let c=9;
if(a>b && b>c)
    document.writeln(a+ "is bigger")
else if(b>c)
   document.writeln (b+   "is bigger")
else
    document.writeln(c+ "is bigger")*/
