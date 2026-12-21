var date = new Date();
var format = "D";
var oldHour = date.getHours();
var oldMinute = date.getMinutes();
var oldSecond = date.getSeconds();
var center = 75;
var listImported = false;
var mode = "Night";
var prevWidth = 0;
var musicStarted = false;
var chosenSong = "Rain";
var music = new Audio("../music/Rain.mp3");
var streak = 0;
var prevStreak = 0;
var streakNeedsRepair = false;
var detailsShown = false;

function changeFormat() {
  if (format == "D") {
    format = "A";
    formatJustBecameA = true;
  } else if (format == "A") {
    format = "D";
  }
}

function dataManager() {
  var streakDisplay = document.getElementById("streakDisplay");
  var streakFlame = document.getElementById("streakFlame");
  var warningSymbol = document.getElementById("repairWarning");
  var nodeRead = false;
  let fileText = sessionStorage.getItem("fileText");
  if (fileText == null) {
    console.log("Filetext is null");
    fileText = {
      listDetails: {},

      miscStatistics: {
        day1: {
          date: "1970-01-01",
          tasksCompleted: 0,
          tasksCompletedArray: [],
          timeInSessions: 0,
          numberOfSessions: 0,
        },
      },
    };
    var currentDate =
      new Date().getFullYear() +
      "-" +
      (new Date().getMonth() + 1) +
      "-" +
      new Date().getDate();
    fileText.miscStatistics["day1"].date = currentDate;
    fileText = JSON.stringify(fileText, null, 2);
    sessionStorage.setItem("fileText", fileText);
  } else {
    fileText = sessionStorage.getItem("fileText");
  }
  fileText = JSON.parse(fileText);
  streak = 0;
  var currentDayNum = 1;
  var currentDay = "day1";
  var daysNotConcurrent = false;
  for (i = 0; i < Object.keys(fileText.miscStatistics).length; i++) {
    var currentDayNumTemp = i + 1;
    var currentDayTemp = "day" + currentDayNumTemp;
    var oldDateText = fileText.miscStatistics[currentDayTemp].date;
    var oldDate = new Date(oldDateText);
    var newDate = new Date(oldDate);
    newDate.setDate(newDate.getDate() + 1);
    //console.log("new Date" + newDate);
    var nextDay = "day" + (currentDayNumTemp + 1);
    if (!fileText.miscStatistics[nextDay]) {
      break;
    }
    var dateAfterText = fileText.miscStatistics[nextDay].date;
    var dateAfter = new Date(dateAfterText);
    if (newDate.toDateString() != dateAfter.toDateString()) {
      daysNotConcurrent = true;
    }
  }
  if (fileText.miscStatistics[currentDay] !== undefined) {
    for (i = 0; i < Object.keys(fileText.miscStatistics).length; i++) {
      if (daysNotConcurrent) {
        streak = 0;
        break;
      }
      if (fileText.miscStatistics[currentDay].tasksCompleted >= 1) {
        streak += 1;
      } else {
        if (newDate.getDate() - 1 == new Date().getDate()  && streak != 0) {
          streakNeedsRepair = true;
          warningSymbol.style.display = "inline";
          streakDisplay.childNodes.forEach((node) => {
            if (node.nodeType === Node.TEXT_NODE && nodeRead == false) {
              node.nodeValue = node.nodeValue = streak + " ";
              nodeRead = true;
            }
          });
        } else {
          warningSymbol.style.display = "none";
        }
        streak = 0;
        break;
      }
      currentDayNum += 1;
      currentDay = "day" + currentDayNum;
    }
  }
  streakDisplay.childNodes.forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE && nodeRead == false) {
      node.nodeValue = node.nodeValue = streak + " ";
      nodeRead = true;
    }
  });
  if (streak == 0) {
    streakFlame.style.color = "#2e260c";
    streakFlame.style.textShadow = "0px 0px 1px #2e260c";
  }
  if (streak >= 1 && streak < 5) {
    streakFlame.style.color = "#c7a63a";
    streakFlame.style.textShadow = "0px 0px 2px #c7a63a";
  }
  if (streak >= 5 && streak < 10) {
    streakFlame.style.color = "#ffcc26";
    streakFlame.style.textShadow = "0px 0px 3px #ffd856";
  }
  if (streak >= 10 && streak < 20) {
    streakFlame.style.color = "#f56e20";
    streakFlame.style.textShadow = "0px 0px 3px #f56e20";
  }
  sessionStorage.setItem("streak", streak);
  //Probably add more of these colors and make this work across pages
}

function navHovered() {
  if (window.innerWidth > 1024) {
    var fullNav = document.getElementById("nav");
    var main = document.getElementById("main");
    var header = document.getElementById("header");
    var navItemList = document.getElementsByClassName("navItem");
    var streakDetails = document.getElementById("streakDetails");
    var streakDisplay = document.getElementById("streakDisplay");
    var warningSymbol = document.getElementById("repairWarning");
    var streakDetailsDiv = document.getElementById("streakDetailsDiv");

    if (fullNav.matches(":hover")) {
      fullNav.style.width = 48 + "px";
      main.style.width = 86 + "vw";
      header.style.width = 86 + "vw";
      for (i = 0; i < navItemList.length; i++) {
        navItemList[i].style.padding = 0.5 + "em";
      }
      streakDetails.style.height = "2.75em";
      streakDetails.style.width = "2.75em";
      streakDisplay.style.height = "5.5em";
      streakDisplay.style.width = "2.75em";
      streakDetailsDiv.style.left = "3.25em";
      warningSymbol.style.height = "1em";
      if (window.innerWidth > 1536) {
        streakDisplay.style.margin = "87.9vh 0 0 0";
      } else {
        streakDisplay.style.margin = "84.9vh 0 0 0";
      }
    } else if (window.name != "Clock") {
      fullNav.style.width = 28 + "px";
      main.style.width = 92 + "vw";
      header.style.width = 92 + "vw";
      for (i = 0; i < navItemList.length; i++) {
        navItemList[i].style.padding = 0 + "em";
        streakDetails.style.height = "1.5em";
        streakDetails.style.width = "1.5em";
        streakDisplay.style.height = "3em";
        streakDisplay.style.width = "1.5em";
        streakDetailsDiv.style.left = "2em";
        warningSymbol.style.height = "0.5em";
        if (window.innerWidth > 1536) {
          streakDisplay.style.margin = "91.9vh 0 0 0";
        } else {
          streakDisplay.style.margin = "88.9vh 0 0 0";
        }
      }
    }
    //In the future use device width to figure this out dynamically
    requestAnimationFrame(navHovered);
  }
}

function viewStreakInfo()
{
  var streakDetailsDiv = document.getElementById("streakDetailsDiv");
  var detailsDivChildren = streakDetailsDiv.children;
  console.log("pressed");
  if (window.innerWidth >= 1024)
  {
    streakDetailsDiv.style.top = "0.25em";
    if (detailsShown)
    {
      streakDetailsDiv.style.width = "0em";
      for (i = 0; i < detailsDivChildren.length; i++)
      {
        detailsDivChildren[i].style.display = "none";
      }
      streakDetailsDiv.style.border = "none";
      detailsShown = false;
    }
    else
    {
      streakDetailsDiv.style.width = "10em";
      streakDetailsDiv.style.height = "97vh";
      //Remove one of these idk which one
      for (i = 0; i < detailsDivChildren.length; i++)
      {
        detailsDivChildren[i].style.display = "inline";
      }
      streakDetailsDiv.style.border = "1px solid";
      /*Remember to change color*/
      console.log("shown");
      detailsShown = true;
    }
  }
    if (window.innerWidth < 1024)
    {
      streakDetailsDiv.style.top = "2.05em";
      if (detailsShown)
      {
        streakDetailsDiv.style.height = "0em";
        streakDetailsDiv.style.width = "100vw";
        for (i = 0; i < detailsDivChildren.length; i++)
        {
          detailsDivChildren[i].style.display = "none";
        }
        streakDetailsDiv.style.border = "none";
        detailsShown = false;
      }
      else
      {
        streakDetailsDiv.style.width = "100vw";
        streakDetailsDiv.style.height = "10em";
        for (i = 0; i < detailsDivChildren.length; i++)
        {
          detailsDivChildren[i].style.display = "inline";
        }
        streakDetailsDiv.style.border = "1px solid";
        console.log("shown");
        detailsShown = true;
      }
    }
    let fileText = sessionStorage.getItem("fileText");
    fileText = JSON.parse(fileText);
    var streakLengthText = document.getElementById("streakLengthText");
    var streakTimeText = document.getElementById("streakTimeText");
    var streakSessionText = document.getElementById("streakSessionText");
    var streakTasksText = document.getElementById("streakTasksText");
    if (streakNeedsRepair == false)
      {
        streakLengthText.textContent = streak.toString();
      }
    var averageTime = 0;
    var totalSessions = 0;
    var totalTasks = 0;
    for (i = 0; i <  Object.keys(fileText.miscStatistics).length; i++)
      {
        var currentDayNumTemp = i + 1;
        var currentDayTemp = "day" + currentDayNumTemp;
        averageTime += fileText.miscStatistics[currentDayTemp].timeInSessions;
        totalSessions += fileText.miscStatistics[currentDayTemp].numberOfSessions;
        totalTasks += fileText.miscStatistics[currentDayTemp].tasksCompleted;
      }
    averageTime = averageTime / Object.keys(fileText.miscStatistics).length;
    streakTimeText.textContent = averageTime;
    totalSessions = totalSessions / Object.keys(fileText.miscStatistics).length;
    streakSessionText.textContent = totalSessions;
    totalTasks = totalTasks / Object.keys(fileText.miscStatistics).length;
    streakTasksText.textContent = totalTasks;
}

function deviceWidthUpdate() {
  if (window.innerWidth < 1024 && prevStreak != streak) {
    if (window.innerWidth < 450) {
      if (streak >= 10 && streak < 100) {
        streakDisplay.style.height = "1.5em";
        streakDisplay.style.width = "3.5em";
        streakDisplay.style.marginRight = "83.5vw";
      } else if (streak >= 100 && streak < 1000) {
        streakDisplay.style.height = "1.5em";
        streakDisplay.style.width = "4em";
        streakDisplay.style.marginRight = "81.5vw";
      } else if (streak >= 1000 && streak < 10000) {
        streakDisplay.style.height = "1.5em";
        streakDisplay.style.width = "4.5em";
        streakDisplay.style.marginRight = "79.5vw";
      } else {
        streakDisplay.style.height = "1.5em";
        streakDisplay.style.width = "3em";
        streakDisplay.style.marginRight = "85.5vw";
      }
    } else if (window.innerWidth > 768) {
      if (streak >= 10 && streak < 100) {
        streakDisplay.style.height = "1.5em";
        streakDisplay.style.width = "3.5em";
        streakDisplay.style.marginRight = "93vw";
      } else if (streak >= 100 && streak < 1000) {
        streakDisplay.style.height = "1.5em";
        streakDisplay.style.width = "4em";
        streakDisplay.style.marginRight = "91vw";
      } else if (streak >= 1000 && streak < 10000) {
        streakDisplay.style.height = "1.5em";
        streakDisplay.style.width = "4.5em";
        streakDisplay.style.marginRight = "89vw";
      } else {
        streakDisplay.style.height = "1.5em";
        streakDisplay.style.width = "3em";
        streakDisplay.style.marginRight = "93vw";
      }
    } else {
      if (streak >= 10 && streak < 100) {
        streakDisplay.style.height = "1.5em";
        streakDisplay.style.width = "3.5em";
        streakDisplay.style.marginRight = "90.5vw";
      } else if (streak >= 100 && streak < 1000) {
        streakDisplay.style.height = "1.5em";
        streakDisplay.style.width = "4em";
        streakDisplay.style.marginRight = "88.5vw";
      } else if (streak >= 1000 && streak < 10000) {
        streakDisplay.style.height = "1.5em";
        streakDisplay.style.width = "4.5em";
        streakDisplay.style.marginRight = "88.5vw";
      } else {
        streakDisplay.style.height = "1.5em";
        streakDisplay.style.width = "3em";
        streakDisplay.style.marginRight = "90.5vw";
      }
    }
    prevStreak = streak;
  }
  if (prevWidth != window.innerWidth) {
    if (window.innerWidth > 1024) {
      navHovered();
      var fullNav = document.getElementById("nav");
      var navs = fullNav.getElementsByTagName("a");
      for (i = 0; i < navs.length; i++) {
        navs[i].style.padding = "0em";
        navs[i].style.margin = "0.5em 0em 0.5em 0em";
      }
      var main = document.getElementById("main");
      var header = document.getElementById("header");
      header.style.position = "relative";
      header.style.top = "0%";
      main.style.position = "relative";
      main.style.top = "0%";
      prevWidth = window.innerWidth;
    } else {
      var warningSymbol = document.getElementById("repairWarning");
      warningSymbol.style.position = "absolute";
      prevWidth = window.innerWidth;
      var fullNav = document.getElementById("nav");
      fullNav.style.width = "99vw";
      var main = document.getElementById("main");
      var header = document.getElementById("header");
      var navs = fullNav.getElementsByTagName("a");
      for (i = 0; i < navs.length; i++) {
        navs[i].style.padding = "0em 0.25em 0em 0.25em";
        navs[i].style.margin = "0em 0.5em 0em 0.5em";
      }
      main.style.width = "99.7vw";
      header.style.width = "99.7vw";
      if (window.innerWidth < 768) {
        header.style.position = "absolute";
        header.style.top = "38vh";
        main.style.position = "absolute";
        main.style.top = "43.5vh";
      } else if (window.innerWidth > 768) {
        header.style.position = "absolute";
        header.style.top = "39.5vh";
        main.style.position = "absolute";
        main.style.top = "43.5vh";
      } else {
        header.style.position = "relative";
        header.style.top = "0%";
        main.style.position = "relative";
        main.style.top = "0%";
      }
      streakDisplay.style.marginTop = "0";
      streakDisplay.style.width = "3em";
      streakDisplay.style.height = "1.5em";
      warningSymbol.style.marginTop = "-0.35em";
      warningSymbol.style.fontSize = "0.5em";
      warningSymbol.style.zIndex = "10";
      if (window.innerWidth < 450) {
        streakDisplay.style.marginRight = "85.5vw";
        warningSymbol.style.marginRight = "82.5vw";
      } else if (window.innerWidth > 768) {
        streakDisplay.style.marginRight = "93vw";
        warningSymbol.style.marginRight = "90.5vw";
      } else {
        streakDisplay.style.marginRight = "90.5vw";
        warningSymbol.style.marginRight = "87.5vw";
      }
      streakDisplay.style.lineHeight = "1.3em";
    }
  }
  requestAnimationFrame(deviceWidthUpdate);
}

function musicControl() {
  var musicButton = document.getElementById("musicButton");
  if (musicStarted == false) {
    musicStarted = true;
    musicButton.textContent = "Stop";
    if (chosenSong == "Rain") {
      console.log(music.src.split("/").pop());
      if (
        music.src.split("/").pop() != "Rain.mp3" &&
        typeof music !== undefined
      ) {
        music = new Audio("../music/Rain.mp3");
        music.loop = true;
      }
      music.play();
    }
    if (chosenSong == "River") {
      if (
        music.src.split("/").pop() != "River.mp3" &&
        typeof music !== undefined
      ) {
        music = new Audio("../music/River.mp3");
        music.loop = true;
      }
      music.play();
    }
    if (chosenSong == "White Noise") {
      if (
        music.src.split("/").pop() != "White Noise.mp3" &&
        typeof music !== undefined
      ) {
        music = new Audio("../music/White Noise.mp3");
        music.loop = true;
      }
      music.play();
    }
  } else {
    musicStarted = false;
    musicButton.textContent = "Start";
    music.pause();
  }
}

function selectSong(song) {
  if (song != chosenSong) {
    chosenSong = song;
    musicStarted = false;
    music.pause();
    musicControl();
  }
  var musicText = document.getElementById("chosenSong");
  if (song == "Rain" && musicStarted == false) {
    chosenSong = "Rain";
  }
  if (song == "River" && musicStarted == false) {
    chosenSong = "River";
  }
  if (song == "White Noise" && musicStarted == false) {
    chosenSong = "White Noise";
  }
  musicText.textContent = "Current Soundscape: " + chosenSong;
}

document.addEventListener("DOMContentLoaded", (event) => {
  deviceWidthUpdate();
  dataManager();
  setInterval(dataManager, 1000);
  if (window.innerWidth > 1024) {
    navHovered();
    prevWidth = window.innerWidth;
  } else {
    prevWidth = window.innerWidth;
    var fullNav = document.getElementById("nav");
    fullNav.style.width = "99vw";
    var main = document.getElementById("main");
    var header = document.getElementById("header");
    main.style.width = "99.7vw";
    header.style.width = "99.7vw";
  }
  var streakDetailsDiv = document.getElementById("streakDetailsDiv");
  var detailsDivChildren = streakDetailsDiv.children;
  if (window.innerWidth < 1024)
  {
    streakDetailsDiv.style.width = "100vw";
    streakDetailsDiv.style.height = "0em";
  }
  else
  {
    streakDetailsDiv.style.width = "0em";
    streakDetailsDiv.style.height = "97vh";
  }
  streakDetailsDiv.style.border = "none";
  for (i = 0; i < detailsDivChildren.length; i++)
    {
      detailsDivChildren[i].style.display = "none";
    }
});