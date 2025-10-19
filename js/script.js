//defining result text
const result = document.querySelector(".result-text");
//defining buttons
const buttons = document.querySelectorAll(".btn");
//defining currentInput variable
let currentInput = "";

//defining handleButtonClick function for checking which button is active
function handleButtonClick(value){
    if(value === "ac" || value === "Escape"){
        currentInput = "";
        result.textContent = "0";
    }
    else if(value === "del" || value === "Backspace"){
        currentInput = currentInput.slice(0 , -1);
        result.textContent = currentInput || "0";
    }
    else if(value === "=" || value === "Enter"){
        try{
            let calculation = eval(currentInput);
            result.textContent = calculation;
            currentInput = calculation.toString();
        }
        catch(error){
            result.textContent = "Error";
            currentInput = "";
        }
    }
    else if(value === "%"){
        currentInput = (parseFloat(currentInput) / 100).toString();
        result.textContent = currentInput;
    }
    else{
        const allowed = /[0-9+\-*/.]/;
        if(allowed.test(value)){
            currentInput += value;
            result.textContent = currentInput;
        }
    }
}

//activating handleButtonClick function for calculator buttons
buttons.forEach(button => {
    button.addEventListener("click" , () => {
        const value = button.textContent;
        handleButtonClick(value);
    })
})

//activating handleButtonClick function for keyboard
document.addEventListener("keydown" , (event) => {
    handleButtonClick(event.key);
})