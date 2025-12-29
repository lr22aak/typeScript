let obj={
    x:200,
    y:300,
    abc:()=>{},
    test:()=>{}
};  //
// x,y properties , abc,test method  (all are public )

// interface
interface xi{
    a:number,
    b:number
}
// step1
interface onlineI{
    x:xi,
    a:number,
    b:string,
}
// step 2 
class onlineClass implements onlineI {
 public x={a:200,b:300,c:300};
 public a;
 public b;
 public c;
 private t;
 protected aa;

}
// step 3 
let onineObj=new onlineClass();




// step1 to step3 
let onlineObj2:onlineI={
x:{ a:300,b:400},
a:200,
b:'srinivas'
}
// onlineObj2.x.a
// single step
let onlineObj3={
    a:300,
    b:400
}