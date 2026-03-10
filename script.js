function toggleTheme(){
document.body.classList.toggle("dark");
}

function validateForm(){

let name=document.getElementById("name").value;

if(name==""){
alert("Please enter your name");
return false;
}

alert("Message sent successfully!");
return true;

}