function palindromeChecker(){
    var word = document.getElementById("input").value.toLowerCase();
    var reverse = "";
    var result = document.getElementById("text");
    for(var i=word.length-1; i>=0; i--){
        reverse += word[i];
        if(word == reverse){
            document.getElementById("text").innerHTML = "✅ " + word + " is a Palindrome Word"
            result.style.color = "#16C60C";
        }
        else{
            document.getElementById("text").innerHTML = "❌ " + word + " is not a Palindrome Word"
            result.style.color = "#F03A17";
        }
    }
    document.getElementById("input").value = "";
}
