interface father{
working:any;
x?:any;
}
interface mother{
    cooking:any;

}
interface grandFather{

}
class strinivas implements father,mother,grandFather{
public working="Farmer";
cooking="Food";
a:100;
}

let objS=new strinivas();

let objR:father;
