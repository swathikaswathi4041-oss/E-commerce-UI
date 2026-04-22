function add(){
    console.log("addddd")
    let n1 =document.getElementById("num1").value;
    let n2 =document.getElementById("num2").value;
     let sum =Number(n1) + Number(n2);
      console.log(sum)
document.getElementById("result").innerHTML="Sum:"+sum;

}


function clearField(){
    document.getElementById("num1").value=" ";
    document.getElementById("num2").value=" ";
    document.getElementById("result").innerHTML=" ";
}