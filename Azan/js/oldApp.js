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
    "پنج شنبه",
    "جمعه",
    "شنبه",
    "يكشنبه",
    "دوشنبه",
    "سه شنبه",
    "چهارشنبه"
  );

  return `${week[value.day % 7]} ${value.day} ${months[value.month - 1]}`;
}
function setTable(jsonResponse) {
  $(".AZ").footable({
    columns: $.get("/UserFiles/yuzmart/Files/land/json/columns_azan.json"),
    rows: JSON.parse("[" + jsonResponse + "]"),
  });
}
let today = new Date().toLocaleDateString("fa-IR");
console.log(today);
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
  var max_rows = 30;
  var Json_response = "";
  while (max_rows > 0) {
    var end = "";
    if ((this_month != 0) & (Today != 0)) {
      end = `&month=${this_month}&day=${Today}`;
    }
    city = "رشت";
    url = `https://api.keybit.ir/owghat/?city=${city}${end}`;
    Today++;
    response = await fetch(url);
    data = await response.json();
    console.log(data);
    // do what you want with data1 and data2 here weekday
    jTable = data.result;
    jTable.date = { day: jTable.day, month: jTable.month };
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
  console.log(data);
  // do what you want with data1 and data2 here
  this_month = await data.result.month;
  Today = await data.result.day;
  console.log(Today);
  return new Array(this_month, Today);
}
let Today, this_month;
res = getDay();
res.then(function (eval) {
  getData(eval[1], eval[0]).then(function (val) {
    setTable(val);
  });
});
