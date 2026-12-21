var date = new Date();
var alreadyNotified = sessionStorage.getItem("notified");
var notifTimeout = date.getSeconds();
var notifOffset = 3;
var notifCount;
var notifTimeoutChanged = false;
var doneCounting = false;
var sentNotification = false;
var remindedUser = [];
var madeList = false;
var listImported = false;
var mode = "Night";
var prevWidth = 0;
var prevStreak = 0;
var file;
var fileText;
var autosaved;
var listContents = [];
var prevListContents = [];
var datesCreated = [];
var datesCompleted = [];
var itemName;
var currentDay;
var sessionCompleted = false;
var streak = 0;
var streakNeedsRepair = false;
var detailsShown = false;

//Add Recurring Tasks
//Add Eisenhower Matrix

function updateNavSize() {
  if (window.innerWidth > 1024) {
    var body = document.body;
    var html = document.documentElement;
    var height = Math.max(
      body.scrollHeight,
      body.offsetHeight,
      html.clientHeight,
      html.scrollHeight,
      html.offsetHeight
    );
    var fullNav = document.getElementById("nav");
    if (fullNav.style.height != height - 60 + "px") {
      fullNav.style.height = height - 30 + "px";
    }
    requestAnimationFrame(updateNavSize);
  }
}
function remindUser() {
  var date = new Date();
  var listbox = document.getElementById("listBox");
  var notifTimes = [];
  var notifText = [];
  if (sessionStorage.getItem("sentNotification") != null) {
    sentNotification = sessionStorage.getItem("sentNotification");
  }
  if (Notification.permission !== "granted") {
    Notification.requestPermission();
  }
  if (Notification.permission == "granted" && sentNotification == false) {
    var reminder = new Notification("Important: ", {
      body: "Reminders enabled!\n",
      icon: "./images/favicon1.png",
    });
    sentNotification = true;
    sessionStorage.setItem("sentNotification", sentNotification);
  }
  for (i = 0; i < listbox.childElementCount; i++) {
    if (listbox.children[i].className == "dateInput") {
      notifTimes.push(listbox.children[i].value);
    } else if (listbox.children[i].className == "listItem") {
      notifText.push(listbox.children[i].textContent.replace("\n", ""));
    }
  }
  for (i = 0; i < notifTimes.length; i++) {
    if (
      (date.getTime() >= new Date(notifTimes[i]).getTime() &&
        remindedUser[i] == false) ||
      (remindedUser[i] == null &&
        date.getTime() >= new Date(notifTimes[i]).getTime())
    ) {
      console.log("Current date: " + date.getTime());
      console.log("Past date: " + new Date(notifTimes[i]).getTime());
      console.log(date.getTime() >= new Date(notifTimes[i]).getTime());
      if (!isNaN(new Date(notifTimes[i]).getTime())) {
        var displayTimeMilli =
          date.getTime() - new Date(notifTimes[i]).getTime();
        var displayTime = displayTimeMilli / 1000;
        var displayHours = Math.floor(displayTime / 3600);
        var displayMinutes = Math.floor((displayTime % 3600) / 60);
        var displaySeconds = Math.floor(displayTime % 60);
        var reminder = new Notification("Reminder: ", {
          body:
            notifText[i] +
            " overdue by " +
            displayHours +
            " hours, " +
            displayMinutes +
            " minutes, " +
            displaySeconds +
            " seconds",
          icon: "./images/favicon2.png",
        });
        remindedUser[i] = true;
      }
    }
  }
  requestAnimationFrame(remindUser);
}

function pasteSymbol(symbol) {
  var textbox = document.getElementById("notesInput");
  textbox.value = textbox.value + symbol;
}

function makeList() {
  madeList = true;
  autosaved = false;
  var textbox = document.getElementById("notesInput");
  var listbox = document.getElementById("listBox");
  if (listbox.classList.contains("listItem") != null) {
    listbox.textContent = "";
  }
  var textList = textbox.value;
  textList = textList.split("•");
  textList.shift();
  console.log(textList);
  for (i = 0; i < textList.length; i++) {
    dateInput = document.createElement("input");
    dateInput.type = "datetime-local";
    dateInput.className = "dateInput";
    dateInput.name = "dateInput" + i;
    let offset = new Date().getTimezoneOffset() * 60000;
    let localISOTime = new Date(new Date() - offset).toISOString().slice(0, 16);
    datesCreated[i] = localISOTime;
    listbox.appendChild(dateInput);
    dateInputs = document.getElementsByClassName("dateInput");
    for (j = 0; j < dateInputs.length; j++) {
      let date = new Date().setDate(new Date().getDate() + 1);
      let offset = new Date().getTimezoneOffset() * 60000;
      let newLocalISOTime = new Date(date - offset).toISOString().slice(0, 16);
      console.log(newLocalISOTime);
      dateInputs[j].value = newLocalISOTime;
    }
    console.log(datesCreated);
    checkBox = document.createElement("input");
    checkBox.type = "checkbox";
    checkBox.className = "checkBox";
    checkBox.name = "checkBox" + i;
    listbox.appendChild(checkBox);
    listItem = document.createElement("label");
    listItem.className = "listItem";
    listItem.name = "listItem" + i;
    listText = document.createTextNode(" " + textList[i]);
    spacing = document.createElement("p");
    listItem.for = "listItem" + i;
    listItem.appendChild(listText);
    listbox.appendChild(listItem);
    listbox.appendChild(spacing);
  }
  let fileText = sessionStorage.getItem("fileText");
  fileText = JSON.parse(fileText);
  fileText.listDetails = {};
  fileText = JSON.stringify(fileText, null, 2);
  sessionStorage.setItem("fileText", fileText);
}

function addToList() {
  autosaved = false;
  var textbox = document.getElementById("notesInput");
  var listbox = document.getElementById("listBox");
  var textList = textbox.value;
  textList = textList.split("•");
  textList.shift();
  console.log(textList);
  for (i = 0; i < textList.length; i++) {
    dateInput = document.createElement("input");
    dateInput.type = "datetime-local";
    dateInput.className = "dateInput";
    dateInput.name = "dateInput" + i;
    let offset = new Date().getTimezoneOffset() * 60000;
    let localISOTime = new Date(new Date() - offset).toISOString().slice(0, 16);
    datesCreated[i] = localISOTime;
    listbox.appendChild(dateInput);
    dateInputs = document.getElementsByClassName("dateInput");
    for (j = 0; j < dateInputs.length; j++) {
      let date = new Date().setDate(new Date().getDate() + 1);
      let offset = new Date().getTimezoneOffset() * 60000;
      let newLocalISOTime = new Date(date - offset).toISOString().slice(0, 16);
      console.log(newLocalISOTime);
      dateInputs[j].value = newLocalISOTime;
    }
    datesCreated[i] = listbox.children[i].value;
    checkBox = document.createElement("input");
    checkBox.type = "checkbox";
    checkBox.className = "checkBox";
    checkBox.name = "checkBox" + i;
    listbox.appendChild(checkBox);
    listItem = document.createElement("label");
    listItem.className = "listItem";
    listItem.name = "listItem" + i;
    listText = document.createTextNode(" " + textList[i]);
    spacing = document.createElement("p");
    listItem.for = "listItem" + i;
    listItem.appendChild(listText);
    listbox.appendChild(listItem);
    listbox.appendChild(spacing);
  }
}

function autosaveManager() {
  sessionCompleted = sessionStorage.getItem("sessionCompleted");
  var listbox = document.getElementById("listBox");
  listContents = [];
  for (i = 0; i < listbox.childElementCount; i++) {
    if (listbox.children[i].className == "checkBox") {
      listContents.push(listbox.children[i].checked);
    }
    if (listbox.children[i].className == "dateInput") {
      listContents.push(listbox.children[i].value);
    } else if (listbox.children[i].className == "listItem") {
      listContents.push(listbox.children[i].textContent);
    }
  }

  if (listContents.length == prevListContents.length) {
    var arraysAreEqual = true;
    for (i = 0; i < listContents.length; i++) {
      if (listContents[i] != prevListContents[i]) {
        arraysAreEqual = false;
      }
    }
  } else {
    arraysAreEqual = false;
  }

  if (
    autosaved == false ||
    arraysAreEqual == false ||
    sessionCompleted == true ||
    listImported == true
  ) {
    autosaved = true;
    sessionCompleted = false;
    prevListContents = [];
    prevListContents = listContents;
    autosaveList();
  }
  requestAnimationFrame(autosaveManager);
}

//Make the datamanager interpret the data more in depth like with what time youre most productive or somethin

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

function autosaveList() {
  var listbox = document.getElementById("listBox");
  fileText = sessionStorage.getItem("fileText");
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
  }
  fileText = sessionStorage.getItem("fileText");
  fileText = JSON.parse(fileText);

  var currentItem = -1;
  currentDay = "day" + (Object.keys(fileText.miscStatistics).length + 1);
  var pastDay = "day" + Object.keys(fileText.miscStatistics).length;
  var currentDate =
    new Date().getFullYear() +
    "-" +
    (new Date().getMonth() + 1) +
    "-" +
    new Date().getDate();
  if (fileText.miscStatistics[pastDay].date == currentDate) {
    currentDay = pastDay;
  }
  if (
    fileText.miscStatistics[currentDay] === undefined ||
    fileText.miscStatistics[currentDay].date != currentDate
  ) {
    fileText.miscStatistics[currentDay] = {
      date: "1970-01-01",
      tasksCompleted: 0,
      tasksCompletedArray: [],
      timeInSessions: 0,
      numberOfSessions: 0,
    };
  }
  fileText.miscStatistics[currentDay].date = currentDate;
  for (i = 0; i < listbox.childElementCount; i++) {
    if (listbox.children[i].className == "dateInput") {
      currentItem += 1;
      itemName = "item" + (currentItem + 1);
      if (fileText.listDetails[itemName] === undefined) {
        fileText.listDetails[itemName] = {
          done: true,
          dateCreated: "1970-01-01T00:00",
          dateDue: "1970-01-01T00:00",
          dateCompleted: "1970-01-01T00:00",
          textContent: "Hello World",
        };
      }
      if (fileText.listDetails[itemName].dateCreated == "1970-01-01T00:00") {
        fileText.listDetails[itemName].dateCreated = datesCreated[currentItem];
      }
      if (listbox.children[i].value == "") {
        fileText.listDetails[itemName].dateDue = "1970-01-01T00:00";
      } else {
        fileText.listDetails[itemName].dateDue = listbox.children[i].value;
      }
    } else {
      itemName = "item" + (currentItem + 1);
      if (fileText.listDetails[itemName] === undefined) {
        fileText.listDetails[itemName] = {
          done: true,
          dateCreated: "1970-01-01T00:00",
          dateDue: "1970-01-01T00:00",
          dateCompleted: "1970-01-01T00:00",
          textContent: "Hello World",
        };
      }
    }

    if (listbox.children[i].className == "checkBox") {
      fileText.listDetails[itemName].done = listbox.children[i].checked;
      if (listbox.children[i].checked) {
        let offset = new Date().getTimezoneOffset() * 60000;
        let localISOTime = new Date(new Date() - offset)
          .toISOString()
          .slice(0, 16);
        if (
          fileText.listDetails[itemName].dateCompleted == "1970-01-01T00:00"
        ) {
          fileText.listDetails[itemName].dateCompleted = localISOTime;
          if (
            fileText.miscStatistics[currentDay].tasksCompletedArray[
              currentItem
            ] != true
          ) {
            fileText.miscStatistics[currentDay].tasksCompletedArray[
              currentItem
            ] = true;
            fileText.miscStatistics[currentDay].tasksCompleted += 1;
          }
        }
      } else if (fileText.listDetails[itemName].dateCompleted == undefined) {
        if (
          fileText.miscStatistics[currentDay].tasksCompletedArray[
            currentItem
          ] == true
        ) {
          fileText.miscStatistics[currentDay].tasksCompletedArray[
            currentItem
          ] = false;
          fileText.miscStatistics[currentDay].tasksCompleted -= 1;
        }
        fileText.listDetails[itemName].dateCompleted = undefined;
      }
    } else if (listbox.children[i].className == "listItem") {
      fileText.listDetails[itemName].textContent = listbox.children[
        i
      ].textContent.replace(/ /g, "");
    }
  }
  fileText = JSON.stringify(fileText, null, 2);
  sessionStorage.setItem("fileText", fileText);
}

function saveList() {
  fileText = sessionStorage.getItem("fileText");
  console.log(fileText);
  file = new Blob([fileText], { type: "text/plain" });
  var fileLink = document.createElement("a");
  fileLink.href = URL.createObjectURL(file);
  fileLink.download = "savedList.txt";
  document.body.appendChild(fileLink);
  fileLink.click();
  document.body.removeChild(fileLink);
}

function importList() {
  //Literally do the opposite of what you did to save the list
  var chosenFile = document.getElementById("fileSelect");
  var submitFile = document.getElementById("fileSubmitButton");
  chosenFile.style.display = "inline-block";
  submitFile.style.display = "inline";
}

function submitList() {
  madeList = false;
  listImported = false;
  console.log("File is being loaded...");
  const fileReader = new FileReader();
  var chosenFile = document.getElementById("fileSelectInput");
  var textbox = document.getElementById("notesInput");
  var listbox = document.getElementById("listBox");
  textbox.value = "";
  fileReader.onload = readerLoaded;
  function readerLoaded() {
    console.log("File has been read!");
    fileText = fileReader.result;
    fileText = JSON.parse(fileText);
    console.log(fileText);
    var maxItem = Object.keys(fileText.listDetails).length;
    var currentItem = "item1";
    for (i = 0; i < maxItem; i++) {
      console.log(currentItem);
      dateInput = document.createElement("input");
      dateInput.type = "datetime-local";
      dateInput.className = "dateInput";
      dateInput.name = "dateInput" + i;
      dateInput.value = fileText.listDetails[currentItem].dateDue;
      listbox.appendChild(dateInput);
      checkBox = document.createElement("input");
      checkBox.type = "checkbox";
      checkBox.className = "checkBox";
      checkBox.name = "checkBox" + i;
      checkBox.checked = fileText.listDetails[currentItem].done;
      listbox.appendChild(checkBox);
      listItem = document.createElement("label");
      listItem.className = "listItem";
      listItem.name = "listItem" + i;
      listText = document.createTextNode(
        " " + fileText.listDetails[currentItem].textContent
      );
      textbox.value += "•" + fileText.listDetails[currentItem].textContent;
      spacing = document.createElement("p");
      listItem.for = "listItem" + i;
      listItem.appendChild(listText);
      listbox.appendChild(listItem);
      listbox.appendChild(spacing);
      remindedUser = [];
      currentItem = "item" + (2 + i);
    }
    fileText = JSON.stringify(fileText, null, 2);
    sessionStorage.setItem("fileText", fileText);
    listImported = true;
  }
  fileReader.readAsText(chosenFile.files[0]);
  console.log("File has loaded!");
}

function deviceWidthUpdate() {
  //I know this is a weird place to put this, but it runs every frame which works for the use case so imma just keep it
  var labels = document.getElementsByTagName("label");
  var streakDisplay = document.getElementById("streakDisplay");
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
      updateNavSize();
      var fullNav = document.getElementById("nav");
      var navs = fullNav.getElementsByTagName("a");
      for (i = 0; i < navs.length; i++) {
        navs[i].style.padding = "0em";
        navs[i].style.margin = "0.5em 0em 0.5em 0em";
      }
      prevWidth = window.innerWidth;
    } else {
      var warningSymbol = document.getElementById("repairWarning");
      warningSymbol.style.position = "absolute";
      var fullNav = document.getElementById("nav");
      fullNav.style.width = "99vw";
      fullNav.style.height = "1.75em";
      var main = document.getElementById("main");
      var header = document.getElementById("header");
      main.style.width = "99.7vw";
      header.style.width = "99.7vw";
      var navs = fullNav.getElementsByTagName("a");
      for (i = 0; i < navs.length; i++) {
        navs[i].style.padding = "0em 0.25em 0em 0.25em";
        navs[i].style.margin = "0em 0.5em 0em 0.5em";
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
      prevWidth = window.innerWidth;
    }
  }
  requestAnimationFrame(deviceWidthUpdate);
}

document.addEventListener("DOMContentLoaded", (event) => {
  if (window.innerWidth > 1024) {
    navHovered();
    updateNavSize();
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
  var chosenFile = document.getElementById("fileSelectInput");
  fileText = sessionStorage.getItem("fileText");
  fileText = JSON.parse(fileText);
  if (Object.keys(fileText.listDetails) === null)
    {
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
      fileText = JSON.parse(fileText);
    }
  if (Object.keys(fileText.listDetails).length > 0)
    {
      fileText = JSON.stringify(fileText, null, 2); //Maybe Remove This
      file = new Blob([fileText], { type: "text/plain" });
      fileToAdd = new File([file], "savedList.txt", { type: "text/plain" });
      console.log(file)
      datatransfer = new DataTransfer();
      datatransfer.items.add(fileToAdd);
      chosenFile.files = datatransfer.files;
      submitList();
    }
  remindUser();
  deviceWidthUpdate();
  autosaveManager();
  dataManager();
  setInterval(dataManager, 1000);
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

document.addEventListener("keyup", (event) => {
  var keyName = event.key;
  if (
    keyName == "Enter" &&
    document.getElementById("notesInput") != null &&
    document.getElementById("notesInput").value.includes("•")
  ) {
    pasteSymbol("•");
  }
});