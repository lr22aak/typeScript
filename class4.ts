class father{
    public working:any="Building house";
}
class mother {
    public cooking:any="Egg curry";
}
class grndMother{
    public test=500;
}
 interface grandFather{
     a:number;
 }
class srinivas extends father implements grandFather {
    ///public mother:mother;
    //private gr:grndMother;
constructor(private gr:grndMother,private mother:mother){
   super(); 
}
a=400;
}