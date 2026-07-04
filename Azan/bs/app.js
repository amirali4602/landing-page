const app = {
  result: "",
  month: 0,
  day: 0,
  rows: 0,
  json: "",
  GetPrays: (data) => {
    this.result = JSON.stringify(data.result);
    return this.result;
  },
  Table: (responseJson) => {
    jQuery(function ($) {
      $("#AZ").footable({
        columns: $.get("/UserFiles/yuzmart/Files/land/json/columns_azan.json"),
        rows: JSON.parse("[" + responseJson.slice(0, -1) + "]"),
      });
    });
  },
  fetchPrayer: async (month, day) => {
    month = this.month || 0;
    day = this.day || 0;
    this.rows--;
    this.month = month || 0;
    this.day = day || 0;
    city = "رشت";
    if ((month != 0) & (day != 0)) {
      end = `&month=${month}&day=${day}`;
    } else {
      end = "";
    }
    // &day=${day}&month=${month}
    url = `https://api.keybit.ir/owghat/?city=${city}${end}`;
    await fetch(url)
      .then((resp) => {
        if (!resp.ok) throw new Error(resp.statusText);
        return resp.json();
      })
      .then((data) => {
        this.json += JSON.stringify(data.result) + ",";
        this.day = data.result.day;
        this.month = data.result.month;
      })
      .then(() => {
        if (this.rows <= 0) {
          this.table(this.json);
        } else {
          this.day++;
          app.fetchPrayer(this.month, this.day);
          console.log(this.rows);
        }
      })
      .catch(console.err);
  },
};
//app.fetchPrayer();
