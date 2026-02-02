const passwordField = document.getElementById("passwordInput");
const inputLength = document.getElementById("length");
const upperCase = document.getElementById("upperCase");
const lowerCase = document.getElementById("lowerCase");
const numbers = document.getElementById("number");
const symbols = document.getElementById("symbol");
const generateButton = document.getElementById("generateBtn");
const copyButton = document.getElementById("copyBtn");


const upCaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const loCaseChars = "abcdefghijklmnopqrstuvwxyz";
const numberChars = '0123456789';
const symbolChars = "`!@#$%^&*()_+,<.>/?;:'/|{}[]"

generateButton.addEventListener('click',
generatePasswor);



copyButton.addEventListener("click" , () => {

    if(passwordField.value === ""){
        alert("No Password Copied");
        return;
    }

    passwordField.select();

    navigator.clipboard.writeText(passwordField.value);

    alert("Password Copied")
})

function generatePassword(){

    // we use this because when I try to regenerate password - previous password should be viped out
    passwordField.value = "" ;

    const length = inputLength.value;

    let allowedChars = "" ;
    let password = "" ;

    if (upperCase.checked){
        allowedChars += upCaseChars
    }

    if(lowerCase.checked){
        allowedChars += loCaseChars
    }

    if(numbers.checked){
        allowedChars += numberChars
    }

    if(symbols.checked){
        allowedChars += symbolChars
    }

    if(allowedChars === ""){
        alert("Please select atleast one option!")
        return;
    }


    for(i = 0 ; i < length ; i++){

    const randomIndex = Math.floor(Math.random() * allowedChars.length)
    password += allowedChars[randomIndex];
    }

    passwordField.value += password ;
}


