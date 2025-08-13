


let rootPath = "https://mysite.itvarsity.org/api/ContactBook/";

const DEFAULT_API_KEY = "appacademy@itvarsity.org";

let apiKey = getApiKey();

function getApiKey() {
  const saved = localStorage.getItem("apiKey");
  if (saved && saved.trim() !== "") {
    return saved;
  }
  return DEFAULT_API_KEY;
}