function Solve(val){
   let press = document.getElementById("res");
   press.value += val;
}

function Result(){
   input = document.getElementById("res").value;
   try {
      let output = eval(input);
      document.getElementById("res").value = output;
   } catch (error) {
      document.getElementById("res").value = "Error";
   }
}

function Back(){
   let v = document.getElementById("res").value;
   v = v.slice(0, -1);
   document.getElementById("res").value = v;
}

function Clear(){
   document.getElementById("res").value = "";
}

document.addEventListener("keydown", function(event) {
   let pressedKey = event.key;
   let validKeys = "0123456789+-*/.%";
   if (validKeys.includes(pressedKey)){
      Solve(pressedKey);
   }
   else if (pressedKey === "Enter") {
      Result();
   }
   else if (pressedKey === "Backspace") {
      Back();
   }
   else if (pressedKey.toLowerCase() === "c") {
      Clear();
   }
});