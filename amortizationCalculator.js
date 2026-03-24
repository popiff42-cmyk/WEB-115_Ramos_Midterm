document.getElementById("Button1").addEventListener("click", loanCalculator);

//const userInput = document.getElementById("input").addEventListener("input")

function loanCalculator() {
    var userLoanAmount = prompt("Enter your inital loan amount (numeric, no commas)");
    var userDownPayment = prompt("Enter your down payment AS A PERCENTAGE!");
    var userLoanTerm = prompt("Enter your loan term in years (must be 15 or 30)");

    let principalLoanAmount = (userLoanAmount - userDownPayment);
    let monthlyInterestRate = (0.0575);
    let totalMonths = (userLoanTerm*12);

    let monthlyPayment = ((monthlyInterestRate * principalLoanAmount) / (1 - Math.pow(1 + monthlyInterestRate, -totalMonths))).toFixed(2);
    let totalInterestPaid = ((monthlyPayment * totalMonths)-principalLoanAmount);

    document.getElementById("output1").innerHTML = "Your loan term years is:" + userLoanTerm
    document.getElementById("output2").innerHTML = "Your annual interest rate is: " + 5.75 + "%"
    
    document.getElementById("output4").innerHTML = "Your principle loan amount is $: " + userLoanTerm
    document.getElementById("output5").innerHTML = "Your total interest (paid) is $: " + totalInterestPaid
    document.getElementById("output6").innerHTML = "test"
    document.getElementById("output7").innerHTML = "Your monthly payment is: $" + monthlyPayment
    

    //alert("Your loan term years is: " + userLoanTerm); // loan term years
    //alert("Your annual interest rate is: " + (monthlyInterestRate*12)*100 + "%"); // annual interest rate
    //alert("Your monthly interest rate is : " + principalLoanAmount*100 + "%"); // monthly interest rate
    //alert("Your principle loan amount is $: " + userLoanTerm); // principle loan amount (after down payment)
    //alert("Your total interest (paid) is $: " + totalInterestPaid); // total interest paid
    //alert(); // total loan cost
    //alert("Your monthly payment is: $" + monthlyPayment); // montly payment
    //alert("t");


    
}
function amortizationSchedule() {
}

