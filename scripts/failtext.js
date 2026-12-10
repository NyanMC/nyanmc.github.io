var splashes = [
    "that's not good.",
    "who you gonna call?",
    "somebody set up us the bomb.",
    "SIGSEGV - segment violation",
    "about:blank",
    "attempt to concatenate a nil value",
    "[Nyantent Deleted]",
    "nice link. unfortunately, your mother",
    "java.lang.NullPointerException",
    "BLOWS UP?!",
    "MixinTransformerError: An unexpected critical error was encountered",
    "ChromaNyan was ejected.",
    "this page is out of logic!",
    "the room between...",
    "ILLEGAL INSTRUCTION"
]

allChars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890"

function generateSplash() {
    var randomSplash = splashes[Math.floor(Math.random() * splashes.length)];
    var randomLink = "";
    for (let i = 0; i < Math.round(Math.random() * 10) + 5; i++) {
        randomLink += allChars[Math.floor(Math.random() * allChars.length)];
    }
    $("#failtext").text(randomSplash);
    $("#unsafety").attr("href", randomLink);
}

$(document).ready(function() {
    generateSplash();
});