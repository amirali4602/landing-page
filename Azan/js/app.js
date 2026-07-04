function getPersianDate(value) {
  let months = new Array(
    "فروردين",
    "ارديبهشت",
    "خرداد",
    "تير",
    "مرداد",
    "شهريور",
    "مهر",
    "آبان",
    "آذر",
    "دي",
    "بهمن",
    "اسفند"
  );
  let week = new Array(
    "شنبه",
    "يكشنبه",
    "دوشنبه",
    "سه شنبه",
    "چهارشنبه",
    "پنج شنبه",
    "جمعه"
  );
  //console.table(value);
  return `${week[value.row % 7]} ${value.day} ${months[value.month - 1]}`;
}
function setTable(jsonResponse) {
  $(".AZ").footable({
    columns: $.get("/UserFiles/yuzmart/Files/land/json/columns_azan.json"),
    rows: JSON.parse("[" + jsonResponse + "]"),
  });
}
let today = new Date().toLocaleDateString("fa-IR");
//console.log(today);
function defDate(day, month) {
  if ((1 <= month <= 6) & (day > 31)) {
    return true;
  } else if ((7 <= month <= 11) & (day > 30)) {
    return true;
  } else if ((month == 12) & (day > 29)) {
    return true;
  }
  return false;
}
function formatDate(day, month) {}
async function getData(Today, this_month) {
  var this_month, Today;
  b_today = Today;
  var max_rows = 30;
  var Json_response = "";
  while (max_rows > 0) {
    var end = "";
    if ((this_month != 0) & (Today != 0)) {
      end = `&month=${this_month}&day=${Today}`;
    }
    city = "رشت";
    url = `https://api.keybit.ir/owghat/?city=${city}${end}`;
    response = await fetch(url);
    data = await response.json();
    //console.log(data);
    // do what you want with data1 and data2 here weekday
    jTable = data.result;
    jTable.date = {
      day: jTable.day,
      month: jTable.month,
      row: b_today,
    };
    Today++;
    b_today++;
    Json_response += JSON.stringify(jTable);
    if (max_rows > 1) {
      Json_response += ",";
    }
    max_rows--;
    if (defDate(Today, this_month)) {
      Today = 1;
      this_month++;
    }
  }
  return Json_response;
}

async function getDay() {
  var this_month, Today;
  city = "رشت";
  url = `https://api.keybit.ir/owghat/?city=${city}`;
  response = await fetch(url);
  data = await response.json();
  //console.log(data);
  // do what you want with data1 and data2 here
  this_month = await data.result.month;
  Today = await data.result.day;
  //console.log(Today);
  return new Array(this_month, Today);
}
let Today, this_month;
res = getDay();
res.then(function (eval) {
  getData(eval[1], eval[0]).then(function (val) {
    setTable(val);
  });
});
// https://muslimsalat.com/rasht/monthly.json?key=bc6c6ab8dc5f3f011e3769cef7124cb5
// async function getSoni() {
//   url = `https://muslimsalat.com/rasht/monthly.json?key=bc6c6ab8dc5f3f011e3769cef7124cb5`;
//   response = await fetch(url, { mode: "cors" });
//   //console.log(response);
//   //console.log(response.items);
//   data = await response.json();
//   //console.log(data);

//   $(".AZ-soni").footable({
//     columns: $.get("/UserFiles/yuzmart/Files/land/json/columns_azan_soni.json"),
//     rows: data.items,
//   });
// }
// getSoni();
async function today() {
  city = "رشت";
  url = `https://api.keybit.ir/owghat/?city=${city}`;
  response = await fetch(url);
  data = await response.json();
  return data;
}
function replaceInner(ids, values) {
  for (let i = 0; i < ids.length; i++) {
    document.querySelector(ids[i]).innerHTML = values[i];
  }
}
function timeLoop(value, timeArr) {}
function run_timer() {
  timeArr = [
    new Date().getHours(),
    new Date().getMinutes(),
    new Date().getSeconds(),
  ];
  Today_value = today();
  document.querySelector("div.date-border > h2").innerHTML =
    "امروز ،" + getPersianDate(Today_value);
  new setInterval(timeLoop(Today_value, timeArr), 1000);
}
