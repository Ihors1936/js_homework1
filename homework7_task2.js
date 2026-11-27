var re = /^[^aA]{6,}$/;

var words = ["Wonderful", "Joyful", "Happiness", "Time", "Task", "Apple"];

for (var i = 0; i < words.length; i++) {
    console.log(words[i] + ": " + re.test(words[i]));
}
