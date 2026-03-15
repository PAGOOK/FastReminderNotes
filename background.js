/*
 Name: FastReminderNotes
 Version: 1.0
 Author: P A G O O K
*/

document.getElementById("button_speichern").addEventListener("click", () => {
  browser.action.setIcon({path: "icons/fastremindernotes_icon.png"});
  window.close();
});

document.getElementById("button_abbrechen").addEventListener("click", () => {
  window.close();},)