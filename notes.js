/*
 Name: FastReminderNotes
 Version: 1.0
 Author: P A G O O K
*/

const eingabe_text = document.getElementById("eingabe");
const button_speichern = document.getElementById("button_speichern");

browser.storage.local.get("savedText").then((result) => {
  if (result.savedText) {
    eingabe_text.value = result.savedText;
  }
});

button_speichern.addEventListener("click", () => {
  const inhalt = eingabe_text.value;
  browser.storage.local.set({savedText: inhalt});
  browser.action.setIcon({path: "icons/FastReminderNotes_Haken.png"});
});

button_abbrechen.addEventListener("click", () => {
  browser.action.setIcon({path: "icons/fastremindernotes_icon.png"});
  window.close();
});

button_x.addEventListener("click", () => {
  eingabe_text.value = "";
  browser.action.setIcon({path: "icons/fastremindernotes_icon.png"});
});