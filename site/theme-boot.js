// Sets the saved theme on <html> before the page draws, so it never flashes the wrong colors.
// The theme list must match THEMES in marquee.js.
// Holiday theme: from December 1 to 27 every player starts on the Christmas theme until they pick
// another theme that season (arcade.themeSeason = the year they picked). After December 27 the
// Christmas theme is gone and players are back on their own theme (or the default).
// ?holiday=christmas or ?holiday=off forces the season on or off for testing (not saved).
(function () {
  "use strict";
  var themes = ["web", "stick", "armor", "lab", "unicorn", "idol", "speed", "christmas"];
  var now = new Date();
  var season = now.getMonth() === 11 && now.getDate() <= 27;
  try {
    var force = new URLSearchParams(window.location.search).get("holiday");
    if (force === "christmas") season = true;
    if (force === "off") season = false;
  } catch (e) { /* ignore */ }
  var year = String(now.getFullYear());
  window.ARCADE_HOLIDAY = season ? { theme: "christmas", year: year } : null;

  var t = null, picked = null;
  try { t = localStorage.getItem("arcade.theme"); picked = localStorage.getItem("arcade.themeSeason"); } catch (e) { /* ignore */ }
  if (themes.indexOf(t) < 0 || (t === "christmas" && !season)) t = "web";
  if (season && picked !== year) t = "christmas";
  document.documentElement.setAttribute("data-theme", t);
})();
