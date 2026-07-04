var time = {
  y: 2022,
  m: 8,
  d: 31,
  sy: 1401,
  sm: 6,
  sd: 9,
  gy: 1444,
  gm: 2,
  gd: 3,
  day_week: "Wednesday",
  day_week_1: "چهارشنبه",
  day_week_2: "الأربعاء",
  M1: "شهریور",
  M2: "صفر",
  M3: "August",
  M4: "سُنبُله",
  H: 0,
  M: 0,
  S: 0,
};
var flag = time.y + "/" + time.m + "/" + time.d;
function process() {
  history.pushState(null, document.title, location.href);
  try {
    document.getElementById("negahdar").remove();
  } catch (e) {}
  var e = document.createElement("div");
  (e.id = "negahdar"),
    (e.innerHTML = html),
    document
      .querySelectorAll("main")[0]
      .insertBefore(e, document.querySelectorAll("hr")[0].nextSibling);
  (t = document.querySelectorAll("body"))[0].scrollTo(0, 0),
    t[0].classList.add("noscroll");
  for (
    var t = document.querySelectorAll("input,select"), n = 0;
    n < t.length;
    n++
  )
    t[n].blur();
  for (
    t = document.querySelectorAll("#result-background,#wait-loader"), n = 0;
    n < t.length;
    n++
  )
    t[n].style.display = "block";
  for (
    t = document.querySelectorAll("#RESULT,#error,#close"), n = 0;
    n < t.length;
    n++
  )
    t[n].style.display = "none";
  var e = document.getElementById("type").value,
    a = fa2en(document.getElementById("input-year").value),
    d = document.getElementById("input-month").value,
    r = document.getElementById("input-day").value,
    s = (input_check(a, d, r, e), "");
  (1 != e && 4 != e) || (s = { sh: "smg", j_y: a, j_m: d, j_d: r, Flag: flag }),
    2 == e && (s = { sh: "gms", j_y: a, j_m: d, j_d: r, Flag: flag });
  JPost(
    "https://www.bahesab.ir/cdn/time/conversion/",
    (s = 3 == e ? { sh: "msg", j_y: a, j_m: d, j_d: r, Flag: flag } : s)
  );
}
var Core = {
  Timer: "",
  Tcancel: function (e) {
    clearTimeout(this.Timer);
  },
  run: function (m) {
    this.Timer = setTimeout(function () {
      document.getElementById("close").style.display = "block";
      var e = document.getElementById("type").value;
      if (200 == m.status) {
        for (
          var t = document.querySelectorAll(
              "#date-1,#date-2,#date-3,#date-11,#date-22,#date-33"
            ),
            n = 0;
          n < t.length;
          n++
        )
          t[n].style.display = "block";
        for (
          var a = "#sirabi,",
            t =
              ((m.y1 <= 0 || m.M1 <= 0 || m.d1 <= 0) &&
                (a += "#date-1,#date-11,"),
              (m.y2 <= 0 || m.M2 <= 0 || m.d2 <= 0) &&
                (a += "#date-3,#date-33,"),
              (m.y3 <= 0 || m.M3 <= 0 || m.d3 <= 0) &&
                (a += "#date-2,#date-22,"),
              document.querySelectorAll(a.replace(/\,$/, ""))),
            n = 0;
          n < t.length;
          n++
        )
          t[n].style.display = "none";
        var a = "",
          a =
            (4 != e &&
              (a =
                m.day_week_1 +
                "&nbsp;،&nbsp;&nbsp;&nbsp;" +
                en2fa(m.d1) +
                "&nbsp;" +
                m.M1 +
                '<span class="falaki" id="falaki">[&nbsp;' +
                m.borj +
                "&nbsp;]</span>&nbsp;&nbsp;&nbsp;&nbsp;" +
                en2fa(m.y1)),
            4 == e &&
              (a =
                m.day_week_1 +
                "&nbsp;،&nbsp;&nbsp;&nbsp;" +
                en2fa(m.d1) +
                "&nbsp;" +
                m.borj +
                '<span class="falaki" id="falaki">[&nbsp;' +
                m.M1 +
                "&nbsp;]</span>&nbsp;&nbsp;&nbsp;&nbsp;" +
                en2fa(m.y1)),
            (document.getElementById("date-1").innerHTML = a),
            (document.getElementById("date-2").innerHTML =
              m.y3 +
              "&nbsp;&nbsp;&nbsp;" +
              m.M3 +
              "&nbsp;&nbsp;" +
              m.d3 +
              "&nbsp;&nbsp;&nbsp;,&nbsp;" +
              m.day_week),
            (document.getElementById("date-3").innerHTML =
              m.day_week_2 +
              "&nbsp;،&nbsp;&nbsp;&nbsp;" +
              en2fa(m.d2) +
              "&nbsp;" +
              m.M2 +
              "&nbsp;&nbsp;&nbsp;&nbsp;" +
              en2fa(m.y2)),
            (document.getElementById("date-11").innerHTML =
              en2fa(m.d1) +
              "&nbsp;/&nbsp;" +
              en2fa(m.m1) +
              "&nbsp;/&nbsp;" +
              en2fa(m.y1)),
            (document.getElementById("date-22").innerHTML =
              m.d3 + "&nbsp;-&nbsp;" + m.m3 + "&nbsp;-&nbsp;" + m.y3),
            (document.getElementById("date-33").innerHTML =
              en2fa(m.d2) +
              "&nbsp;/&nbsp;" +
              en2fa(m.m2) +
              "&nbsp;/&nbsp;" +
              en2fa(m.y2)),
            `${m.M3} (${miladi(m.M3)[1]}) ${miladi(m.M3)[0]} ماه میلادی`),
          d = "",
          d = m.SLeap ? `</br>سال ${en2fa(m.y1)} شمسی کبیسه است` : d,
          a =
            ((d = m.MLeap ? `</br>سال ${en2fa(m.y3)} میلادی کبیسه است` : d),
            (d =
              m.SLeap && m.MLeap
                ? `</br>سال ${en2fa(m.y1)} شمسی و سال ${en2fa(
                    m.y3
                  )} میلادی کبیسه هستند`
                : d),
            (document.getElementById("detail").innerHTML = a + d),
            Math.abs(parseInt(m.day)));
        if (0 == a)
          (document.getElementById("date-6").innerHTML = "امروز"),
            (document.getElementById("today").innerHTML = "");
        else {
          var d = 0,
            r = 0,
            s = 0,
            l = 0,
            o = 0,
            i = 0,
            c = "";
          (1 != e && 4 != e) ||
            ((c = "&nbsp;شمسی"),
            (d = m.dy1),
            (r = m.dm1),
            (s = m.dd1),
            (l = en2fa(time.sy)),
            (i = en2fa(time.sd)),
            1 == e && (o = time.M1),
            4 == e && (o = time.M4)),
            2 == e &&
              ((c = "&nbsp;قمری"),
              (d = m.dy2),
              (r = m.dm2),
              (s = m.dd2),
              (l = en2fa(time.gy)),
              (o = time.M2),
              (i = en2fa(time.gd))),
            3 == e &&
              ((c = "&nbsp;میلادی"),
              (d = m.dy3),
              (r = m.dm3),
              (s = m.dd3),
              (l = time.y),
              (o = time.M3),
              (i = time.d));
          for (
            var u = (u =
                en2fa(d) + " و " + en2fa(r) + " و " + en2fa(s)).replace(
                /و\s+و/g,
                "و"
              ),
              p = 0;
            p < 4;
            p++
          )
            u = u.replace(/^\s+|^و|\s+$|و$/g, "");
          -1 == u.search(/سال|ماه/)
            ? (document.getElementById("date-6").innerHTML =
                en2fa(a) + "&nbsp;&nbsp;روز &nbsp;" + m.past)
            : (document.getElementById("date-6").innerHTML =
                en2fa(a) +
                "&nbsp;&nbsp;روز &nbsp;" +
                m.past +
                "،<br>معادل&nbsp;" +
                u +
                c);
          d =
            3 == e
              ? `${i}&nbsp;${o} (${miladi(o)[1]})&nbsp;` + l
              : i + `&nbsp;${o}&nbsp;` + l;
          document.getElementById(
            "today"
          ).innerHTML = `<span class="stoday">امروز&nbsp;&nbsp;${d}</span>`;
        }
        (document.getElementById("wait-loader").style.display = "none"),
          (document.getElementById("RESULT").style.display = "block");
      } else 1 == e && error("خطا: در این سال اسفند دارای 29 روز است"), 2 == e && error("خطا: در این سال این ماه دارای 29 روز است"), 3 == e && error("خطا: در این سال February دارای 28 روز است"), 4 == e && error("خطا: در این سال حوت دارای 29 روز است");
    }, 300);
  },
  KHata: function () {
    error("خطا: دوباره تلاش کنید");
  },
};
function input_check(e, t, n, a) {
  (-1 == e.search(/[^01-9۰۱۲۳۴۵۶۷۸۹]/) && "" != e) ||
    error("سال صحیح وارد نشده است"),
    (e = parseInt(e)) <= 0 && error("سال صحیح وارد نشده است"),
    3e3 < e && error("سال ورودی در محدوده مجاز نمی باشد"),
    (1 != a && 4 != a) ||
      ((7 != t && 8 != t && 9 != t && 10 != t && 11 != t) ||
        31 != n ||
        error("این ماه دارای 30 روز است"),
      12 == t && 31 == n && error("این ماه کمتر از 31 روز دارد")),
    2 == a && 31 == n && error("ماه قمری کمتر از 31 روز دارد"),
    3 == a &&
      ((4 != t && 6 != t && 9 != t && 11 != t) ||
        31 != n ||
        error("این ماه دارای 30 روز است"),
      2 != t || (30 != n && 31 != n) || error("این ماه کمتر از 30 روز دارد"));
}
function JPost(e, t) {
  var t = "string_o=" + encodeURIComponent(JSON.stringify(t)),
    n = new XMLHttpRequest();
  (n.onreadystatechange = function () {
    4 == n.readyState &&
      200 == n.status &&
      Core.run(JSON.parse(n.responseText)),
      4 == n.readyState && 200 != n.status && Core.KHata();
  }),
    n.open("POST", e, !0),
    n.setRequestHeader("Content-type", "application/x-www-form-urlencoded"),
    n.send(t);
}
function error(e) {
  (document.getElementById("error").innerHTML = en2fa(e)),
    (document.getElementById("wait-loader").style.display = "none");
  for (
    var t = document.querySelectorAll("#close,#error"), n = 0;
    n < t.length;
    n++
  )
    t[n].style.display = "block";
  throw new Error("خطا در ورود اطلاعات!");
}
function Tset(e) {
  var t = document.getElementById("input-year");
  (document.getElementById("input-day").value = 1),
    (t.value = 1 == e || 4 == e ? time.sy : t.value),
    (t.value = 2 == e ? time.gy : t.value),
    (t.value = 3 == e ? time.y : t.value);
}
function cabis(e) {
  return e ? "است" : "نیست";
}
document.getElementById("type").addEventListener("change", function () {
  var e = "";
  1 == (t_c_s = document.getElementById("type").value) &&
    (e = [
      "فروردین",
      "اردیبهشت",
      "خرداد",
      "تیر",
      "مرداد",
      "شهریور",
      "مهر",
      "آبان",
      "آذر",
      "دی",
      "بهمن",
      "اسفند",
    ]),
    2 == t_c_s &&
      (e = [
        "محرم",
        "صفر",
        "ربیع الاول",
        "ربیع الثانی",
        "جمادی الاول",
        "جمادی الثانی",
        "رجب",
        "شعبان",
        "رمضان",
        "شوال",
        "ذی القعده",
        "ذی الحجه",
      ]),
    3 == t_c_s &&
      (e = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
      ]),
    4 == t_c_s &&
      (e = [
        "حَمَل",
        "ثَور",
        "جَوزا",
        "سَرَطان",
        "اَسَد",
        "سُنبُله",
        "میزان",
        "عقرب",
        "قَوس",
        "جَدی",
        "دَلو",
        "حوت",
      ]),
    (document.getElementById("input-month").innerHTML = "");
  for (var t = 0; t < e.length; t++)
    document.getElementById("input-month").innerHTML +=
      '<option value="' + (t + 1) + '">' + e[t] + "</option>";
  Tset(t_c_s);
}),
  document.addEventListener("click", function (e) {
    var e = e.target || e.srcElement,
      t = e.id;
    "input-year" == t && (e.value = ""),
      ("close" != t && "result-background" != t) || window.history.back(),
      "button" == t && process();
  }),
  document.addEventListener("keyup", function (e) {
    (13 != e.keyCode && "Enter" != e.code) || process();
  }),
  window.addEventListener("popstate", function (e) {
    Core.Tcancel(),
      document.getElementsByTagName("body")[0].classList.remove("noscroll"),
      (document.getElementById("result-background").style.display = "none");
  });
var miladi = function (e) {
  var t = [];
  return (
    "January" == e && ((t[0] = "اولین"), (t[1] = "ژانویه")),
    "February" == e && ((t[0] = "دومین"), (t[1] = "فوریه")),
    "March" == e && ((t[0] = "سومین"), (t[1] = "مارچ")),
    "April" == e && ((t[0] = "چهارمین"), (t[1] = "آوریل")),
    "May" == e && ((t[0] = "پنجمین"), (t[1] = "می")),
    "June" == e && ((t[0] = "ششمین"), (t[1] = "ژوئن")),
    "July" == e && ((t[0] = "هفتمین"), (t[1] = "ژوئیه")),
    "August" == e && ((t[0] = "هشتمین"), (t[1] = "اوت")),
    "September" == e && ((t[0] = "نهمین"), (t[1] = "سپتامبر")),
    "October" == e && ((t[0] = "دهمین"), (t[1] = "اکتبر")),
    "November" == e && ((t[0] = "یازدهمین"), (t[1] = "نوامبر")),
    "December" == e && ((t[0] = "دوازدهمین"), (t[1] = "دسامبر")),
    t
  );
};
function en2fa(e) {
  var t = e.toString().split("");
  for (q = 0; q < t.length; q++)
    "0" == t[q] && (t[q] = "۰"),
      "1" == t[q] && (t[q] = "۱"),
      "2" == t[q] && (t[q] = "۲"),
      "3" == t[q] && (t[q] = "۳"),
      "4" == t[q] && (t[q] = "۴"),
      "5" == t[q] && (t[q] = "۵"),
      "6" == t[q] && (t[q] = "۶"),
      "7" == t[q] && (t[q] = "۷"),
      "8" == t[q] && (t[q] = "۸"),
      "9" == t[q] && (t[q] = "۹");
  return t.join("");
}
function fa2en(e) {
  var t = e.toString().replace(/\s+/gi, "").split("");
  for (q = 0; q < t.length; q++)
    "۰" == t[q] && (t[q] = "0"),
      "۱" == t[q] && (t[q] = "1"),
      "۲" == t[q] && (t[q] = "2"),
      "۳" == t[q] && (t[q] = "3"),
      "۴" == t[q] && (t[q] = "4"),
      "۵" == t[q] && (t[q] = "5"),
      "۶" == t[q] && (t[q] = "6"),
      "۷" == t[q] && (t[q] = "7"),
      "۸" == t[q] && (t[q] = "8"),
      "۹" == t[q] && (t[q] = "9");
  return t.join("");
}
window.onload = function () {
  setTimeout(function () {
    document.getElementById("type").selectedIndex = 0;
  }, 0);
};
var html =
  '<div id="result-background" class="result-background"><div id="close" class="close">×</div><div id="error" class="error"></div><div id="RESULT" class="result"><div id="date-6" class="diff"></div><div id="date-1" class="date-1"></div><div id="date-11" class="date-11"></div><div id="date-2" class="date-2"></div><div id="date-22" class="date-22"></div><div id="date-3" class="date-3"></div><div id="date-33" class="date-33"></div><div id="detail" class="detail"></div><div id="today" class="today"></div></div><div id="wait-loader" class="wait-loader"></div></div>';
try {
  var Pl1 = navigator.platform.search("iPhone|Mac"),
    Pl2 = navigator.appVersion.search("iPhone|Mac");
  if (-1 != Pl1 || -1 != Pl2)
    for (
      var list = document.querySelectorAll("input"), i = 0;
      i < list.length;
      i++
    )
      list[i].setAttribute("type", "text");
} catch (e) {}
try {
  (os = navigator.appVersion),
    (ver = os.split("Android")[1]),
    (ver = ver.split(";")[0]),
    (ver = ver.split(".")[0]),
    (ver = parseInt(ver)),
    ver >= 5 && (document.getElementById("app").style.display = "block");
} catch (e) {}
document.addEventListener("click", function (a) {
  var t = (a.target || a.srcElement).id;
  try {
    ("app" != t && "app-1" != t && "app-2" != t && "app-3" != t) ||
      window.location.assign("https://www.bahesab.ir/appd/");
  } catch (a) {}
});
try {
  (os = navigator.platform),
    (ver = os.search("Linux arm")),
    -1 != ver && (document.getElementById("app").style.display = "block");
} catch (t) {}
try {
  document.getElementById("app").addEventListener("click", function () {
    window.location.assign("https://www.bahesab.ir/appd/");
  });
} catch (t) {}
