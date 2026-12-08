$(document).ready(function() {

    /* ================= RACE COUNTDOWNS =================
       All race times are in UTC (the "Z" at the end), so
       the countdown is right in every visitor's time zone.
    ==================================================== */

    // Race start times
    var lasVegas = new Date("2026-11-22T04:00:00Z");  // Las Vegas GP
    var qatar    = new Date("2026-11-29T16:00:00Z");  // Qatar GP
    var abuDhabi = new Date("2026-12-06T13:00:00Z");  // Abu Dhabi GP (2026 finale)
    var bahrain  = new Date("2027-03-14T15:00:00Z");  // Bahrain GP (2027 opener)

    // Turns milliseconds into "97d 06h 12m 30s"
    function formatTime(ms) {
      var totalSeconds = Math.floor(ms / 1000);

      var days    = Math.floor(totalSeconds / 86400);
      var hours   = Math.floor((totalSeconds % 86400) / 3600);
      var minutes = Math.floor((totalSeconds % 3600) / 60);
      var seconds = totalSeconds % 60;

      return days + "d " +
             String(hours).padStart(2, "0") + "h " +
             String(minutes).padStart(2, "0") + "m " +
             String(seconds).padStart(2, "0") + "s";
    }

    function updateCountdowns() {
      var now = new Date();
      var raceName;
      var raceDate;

      // The first race that hasn't started yet is the next race
      if (now < lasVegas) {
        raceName = "Las Vegas Grand Prix";
        raceDate = lasVegas;
      } else if (now < qatar) {
        raceName = "Qatar Grand Prix";
        raceDate = qatar;
      } else if (now < abuDhabi) {
        raceName = "Abu Dhabi Grand Prix";
        raceDate = abuDhabi;
      } else if (now < bahrain) {
        raceName = "Bahrain Grand Prix";
        raceDate = bahrain;
      } else {
        raceDate = null;   // every race on the list has started
      }

      // Box 1: next race
      if (raceDate) {
        $('#next-race-name').text("Next race: " + raceName);
        $('#countdown-next-race').text(formatTime(raceDate - now));
      } else {
        $('#next-race-name').text("Next race");
        $('#countdown-next-race').text("Lights out!");
      }

      // Box 2: start of the 2027 season
      if (now < bahrain) {
        $('#countdown-season').text(formatTime(bahrain - now));
      } else {
        $('#countdown-season').text("Season underway");
      }
    }

    // Run once right away, then every second
    updateCountdowns();
    setInterval(updateCountdowns, 1000);


        /* ================= THEME SWITCHER =================
       Clicking a team button changes data-team on <body>,
       and the CSS variables switch all the colors.
       The choice is saved so every page uses it.
    ==================================================== */

    // When any page loads, use the saved team if there is one
    var savedTeam = localStorage.getItem('team');
    if (savedTeam) {
      $('body').attr('data-team', savedTeam);
    }

    $('#theme-switcher button').click(function() {
      var team = $(this).attr('data-team');   // e.g. "team1"
      $('body').attr('data-team', team);

      if (team === 'default') {
        localStorage.removeItem('team');      // forget the choice
      } else {
        localStorage.setItem('team', team);   // remember it for every page
      }

      return false;                           // don't reload or jump the page
    });
    


    /* ================= TABS =================
       Switching tabs replaces the current page in the
       browser history instead of adding a new stop, so
       the back arrow skips over the tab clicks.
    ========================================== */

    $('.team-tabs a').click(function() {
      var page = $(this).attr('href');   // e.g. "mercedes.html"
      location.replace(page);            // go there without a new history stop
      return false;                      // stop the normal link click
    });

});