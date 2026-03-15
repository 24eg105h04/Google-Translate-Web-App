function translateText(){

let text = document.getElementById("inputText").value;
let lang = document.getElementById("language").value;

let url = "https://api.mymemory.translated.net/get?q=" 
          + text + "&langpair=en|" + lang;

fetch(url)
.then(response => response.json())
.then(data => {

document.getElementById("output").innerText =
data.responseData.translatedText;

});
}