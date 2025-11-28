//display element : input

let display = document.getElementById("inputBox");

//storing all buttons in a string
let buttons = document.querySelectorAll("button");
//console.log(buttons);
let string = "";

//converting  buttons string into an array for operation
let buttonsArray = Array.from(buttons);
//displaying all buttons of an array
// buttonsArray.forEach(function (index) {
//   console.log(index);
// });
// performing operation on each button of an array
// buttonsArray.forEach((btn) => {
//   click on buttons = input, event to store buttons  = output
//      btn.addEventListener("click", function (event) {
//    button is a pointer event which can be targeted on clicking or hover or etc
// console.log(event);
//    pointing button tag along with its data
//          console.log(event.target);
//          pointing only button data
//          console.log(event.target.innerHTML);

//
//   });
// });

//by arrow function
//to store clicked data, note : it is a string object not an array object
buttonsArray.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    //pointing only pointer event's i.e., button's data
    //console.log(e.target.innerHTML);
    //storing all pointed data into a variable
    //operation can be performed either on data(e.target.innerHTML)
    //  or collection of data (string)

    //when entered data is equal to Delete then,
    //operations exception using if and else conditions-

    try {
      if (e.target.innerHTML == "=") {
        string = eval(string);
        display.value = string;
      } else if (e.target.innerHTML == "DEL") {
        string = string.substring(0, string.length - 1);
        display.value = string;
      } else if (e.target.innerHTML == "2nd") {
      } else if (e.target.innerHTML == "deg") {
      } else if (e.target.innerHTML == "sin") {
      } else if (e.target.innerHTML == "cos") {
      } else if (e.target.innerHTML == "tan") {
      } else if (e.target.innerHTML == "x<sup>y</sup>") {
      } else if (e.target.innerHTML == "lg") {
      } else if (e.target.innerHTML == "ln") {
      } else if (e.target.innerHTML == "SQRT") {
        string = Math.sqrt(string);
        display.value = string;
      } else if (e.target.innerHTML == "x!") {
        function factorialIterative(n) {
          if (n < 0) {
            return "Factorial is not defined for negative numbers.";
          } else if (n === 0 || n === 1) {
            return 1;
          } else {
            let result = 1;
            for (let i = 2; i <= n; i++) {
              result *= i;
            }
            return result;
          }
        }
      }
      // display.value = final;
      else if (e.target.innerHTML == "1/x") {
        string = 1 / string;
        display.value = string;
      } else if (e.target.innerHTML == "π") {
        string = 3.141;
        display.value = string;
      } else if (e.target.innerHTML == "e") {
        string = 2.71828183;
        display.value = string;
      } else if (e.target.innerHTML == "AC") {
        string = string.substring(string.length);
        display.value = string;
      } else if (e.target.innerHTML == "%") {
        string = string / 100;
        display.value = string;
      } else {
        string = string + e.target.innerHTML;
        display.value = string;
      }
    } catch (error) {
      error.message = "Error";
      display.value = error.message;
    }
  });
});

//1) clear button not working after output
//2) delete button not working after an output
//3) Introduce default error done
//4) Convert Nan into error using try catch
//5) Introduce buttons like deg,sin, cos and tan
//6) Introduce cashed output on display
//7) Del - = - undefined
//8) Introduce blank or refresh
//9 How to replace * with x in calci
//input in one line and output in the same box in next line like: 8*2 in first line,
//  16 in next line
//9 How to replace  ÷ with / in calci
//10 sqrt giving direct result on display button
