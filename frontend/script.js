// Intentionally vulnerable frontend JS for SAST testing.

// DOM XSS: unsanitized input written into innerHTML
function showMessage() {
  const params = new URLSearchParams(window.location.search);
  const msg = params.get("msg");
  document.getElementById("output").innerHTML = msg;
}

// eval on untrusted input
function runUserExpression(expr) {
  return eval(expr);
}

// document.write with untrusted data
function writeGreeting(name) {
  document.write("<p>Hello " + name + "</p>");
}

// Insecure randomness for a "security token"
function generateToken() {
  return Math.random().toString(36).substring(2);
}

// Hardcoded API key in client-side code
const API_KEY = "AIzaSyD-EXAMPLEFAKEKEYaaaaaaaaaaaaaaaaaaaaaa";

// Disabling TLS/cert validation-like pattern via fetch to http (mixed content)
function loadData() {
  fetch("http://internal-api.example.com/data?key=" + API_KEY)
    .then((r) => r.json())
    .then((data) => (document.getElementById("data").innerHTML = data.html));
}
