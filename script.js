function suggestActivity() {
  let mood = document.getElementById("mood").value;
  let result = document.getElementById("result");

  if (mood == "happy") {
    result.innerText = "Go out with friends";
  } 
  else if (mood == "sad") {
    result.innerText = "Watch a movie";
  } 
  else if (mood == "bored") {
    result.innerText = "Try something new";
  } 
  else {
    result.innerText = "Please select a mood";
  }
}