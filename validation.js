document.getElementById("")

addEventListener("submit",function(event)){event.preventDefault();}

var name=document.getElementById("name").Value;
var number=document.getElementById("number").Value;
var phone=document.getElementById("phone").value;
var email=document.getElementById("email").value;
var insurance=document.getElementById("insurance").value;
var policy=document.getElementById("policy").value;
var username=document.getElementById("username").value;
var password=document.getElementById("password").value;
var confirm=document.getElementById("confirm").value;

if(name==="" || number==="" || phone===""|| email==="")
{
    alert("please Fill the form");
    return false;
}

if (!/^\d{11}$/.test(phone))
   { alert ("phone must be 11 digit");
    return false;
   }