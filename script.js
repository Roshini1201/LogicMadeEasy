
function convert(){
    let num = document.getElementById("inputNumber").value.trim(); // trim to remove spaces
    let choice1 = document.getElementById("conversionType1").value;
    let choice2 = document.getElementById("conversionType2").value;
    let choice = (choice1+"To"+choice2).toLowerCase();

    let result = "";

    // parseInt(string, base);
    // toString to convert into the specific base 
    switch (choice){
        case "dectobin":
            result = parseInt(num, 10).toString(2);
            break;
        case "dectooct":
            result = parseInt(num, 10).toString(8);
            break;
        case "dectohex":
            result = parseInt(num, 10).toString(16).toUpperCase(); //becz hexs contain cap letters
            break;

        case "bintodec":
            result = parseInt(num, 2).toString(10);
            break;
        case "bintooct":
            result = parseInt(num,2).toString(8);
            break;
        case "bintohex":
            result = parseInt(num,2).toString(16).toUpperCase();   
            break;
             
        case "octtodec":
            result = parseInt(num,8).toString(10);
            break;
        case "octtobin":
            result = parseInt(num,8).toString(2);
            break;
        case "octtohex":
            result = parseInt(num,8).toString(16).toUpperCase();
            break;
        
        case "hextodec":
            result = parseInt(num,16).toString(10);
            break;
        case "hextobin":
            result = parseInt(num,16).toString(2);
            break;
        case "hextooct":
            result = parseInt(num,16).toString(8);
            break;

        default:
            alert("Invalid Conversion."); 
            return;   
    }
    if (isNaN(result)){ //NaN !== NaN
        alert("Please Enter Proper Number");
        return;
    }
    document.getElementById("result").innerHTML = `Result: ${result}`;
    
}

function resetForm1(){
    document.getElementById("inputNumber").value = "";
    document.getElementById("conversionType1").selectedIndex = 0;
    document.getElementById("conversionType2").selectedIndex = 0;
    document.getElementById("result").innerHTML = "";
}

function conversionInstructions(){
    alert("Here are the instructions on how to run the following program:\n\n1. Enter a number in the input box.\n2. Select proper conversion types from the dropdown menu.\n3. Click on convert button to get the final result.\n\nNOTE: This converter only works for integer type inputs.");
}


//COMPLEMENTS
function isBinary(str) {
    return str.length > 0 && /^[01]+$/.test(str);
}

function complement(){
    let num = document.getElementById("inputNum").value.trim();
    let choice = document.getElementById("complementType").value;
    if(!isBinary(num)){
        alert("Please enter proper binary values.");
        return;
    }
    let result = "";

    switch(choice){
        case "one":
            for(let i = 0; i<num.length;i++){
                result += num[i]==="0"? "1" : "0";
            }
            break;
        case "two":
            let res = "";
            let carry = 1;
            for(let i = 0; i<num.length;i++){
                res += num[i]==="0"? "1" : "0";
            }  
            result =res.split("");
            for (let i = result.length - 1; i >= 0; i--) {
                if (result[i] === "1" && carry === 1) {
                    result[i] = "0";  // 1+1=0 carry 1
                }else if (carry === 1) {
                    result[i] = "1";
                    carry = 0;  // no more carry
                }
            }
            // If still carry left, add extra 1 at front (optional, depending on use-case)
            if (carry === 1) {
                result.unshift("1");
            }
            result = result.join('');
            break;
        default:
            alert("Invalid Conversion."); 
            return;      
    }
    document.getElementById("result1").innerHTML = `Result: ${result}`;
}

function resetForm2(){
    document.getElementById("inputNum").value = "";
    document.getElementById("complementType").selectedIndex = 0;
    document.getElementById("result1").innerHTML = "";
}

function complementInstructions(){
    alert("Here are the instructions on how to run the following program:\n\n1. Enter a number in the input box.\n2. Select proper complement type from the dropdown menu.\n3. Click on convert button to get the final result.\n\nNOTE: This calculator only works for binary type inputs.");
}


//OPERATORS
function operator(){
    let num1 = document.getElementById("Number1").value.trim();
    let num2 = document.getElementById("Number2").value.trim();
    let choice = document.getElementById("operationType").value;

    if(!isBinary(num1)||!isBinary(num2)){
        alert("Please enter proper binary values.");
        return;
    }

    let n1 = parseInt(num1, 2);
    let n2 = parseInt(num2, 2);
    let result;

    switch (choice) {
        case "AND":
            result = n1 & n2;
            break;
        case "OR":
            result = n1 | n2;
            break;
        case "XOR":
            result = n1 ^ n2;
            break;
        default:
            alert("Enter proper choice.");
            return;
    }
    result = result.toString(2);
    document.getElementById("result2").innerHTML = `Result: ${result}`;
}

function resetForm3(){
    document.getElementById("Number1").value = "";
    document.getElementById("Number2").value = "";
    document.getElementById("operationType").selectedIndex = 0;
    document.getElementById("result2").innerHTML = "";
}

function operatorInstructions(){
    alert("Here are the instructions on how to run the following program:\n\n1. Enter two numbers in the input boxes.\n2. Select proper operator type from the dropdown menu.\n3. Click the compute button to get the final result.\n\nNOTE: This program only works for binary type inputs.");
}