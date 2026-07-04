FooTable.MyFiltering = FooTable.Filtering.extend({
  construct: function (instance) {
    this._super(instance);
    this.statuses = [
      "اُبیبی Obaby",
      "بارلی Barlie",
      "بامبل بیبی Bumble baby",
      "بامبو Bambo",
      "ببم Bebem",
      "بیبی دریم Babydream",
      "بیبی کینگ Baby King",
      "بیبی لینو Baby Lino",
      "بیتا Bita",
      "پرمیس Parmiss",
      "پریما Prima",
      "پمپرز Pampers",
      "تافته Tafteh",
      "جان به به Conbebe",
      "چیکو Chinco",
      "ریلکس بیبی Relax Baby",
      "زاگز Zoggs",
      "شکوه Shokoh",
      "فلوفسان Flufsan",
      "کالمرز Kalmerz",
      "کانفی Confy",
      "کوکومی Coco Mi",
      "ماما Mamma",
      "مای بیبی My Baby",
      "مایا Maya",
      "مرسی Merci",
      "مگ بیبی Mag Baby",
      "مولفیکس Molfix",
      "نارسیس Narcis",
      "هاگیز Huggies",
      "هانیز Honeys",
      "یکتا Yekta",
      "شوگا Shuga",
    ];
    this.def = "قیمت دیگر برندها";
    this.$status = null;
  },
  $create: function () {
    this._super();
    var self = this,
      $form_grp = $("<li/>", { class: "form-group" })
        .append($("<label/>", { class: "sr-only", text: "Status" }))
        .appendTo("div.forecast-table > div > div > form > ul");

    self.$status = $("<select/>", { class: "form-control" })
      .on("change", { self: self }, self._onStatusDropdownChanged)
      .append($("<option/>", { text: self.def }))
      .appendTo($form_grp);

    $.each(self.statuses, function (i, status) {
      self.$status.append($("<option/>").text(status));
    });
  },
  _onStatusDropdownChanged: function (e) {
    var self = e.data.self,
      selected = $(this).val();
    if (selected !== self.def) {
      self.addFilter("status", selected, [5]);
    } else {
      self.removeFilter("status");
    }
    self.filter();
  },
  draw: function () {
    this._super();
    var status = this.find("status");
    if (status instanceof FooTable.Filter) {
      this.$status.val(status.query.val());
    } else {
      this.$status.val(this.def);
    }
  },
});
jQuery(function ($) {
  $("#showcase-example-1").footable({
    paging: {
      enabled: true,
      size: 20,
      position: "center",
      limit: 3,
    },
    filtering: {
      enabled: true,
    },
    sorting: {
      enabled: true,
    },
    components: {
      filtering: FooTable.MyFiltering,
    },
    columns: $.get("/UserFiles/yuzmart/Files/land/json/columns.json"),
    rows: $.get("/UserFiles/yuzmart/Files/land/json/rows.json"),
  });
});
$("[name=status]").on("change", function () {
  var filtering = FooTable.get("#showcase-example-1").use(FooTable.Filtering), // get the filtering component for the table
    filter = $(this).val(); // get the value to filter by
  if (filter === "none") {
    // if the value is "none" remove the filter
    filtering.removeFilter("status");
  } else {
    // otherwise add/update the filter.
    filtering.addFilter("status", filter, [5]);
  }
  filtering.filter();
});
function currency_format_less(value) {
  return "از " + value + " تومان ";
}

function currency_format_more(value) {
  return "تا " + value + " تومان ";
}

function imageMaker(value) {
  if (value && value.img != "None") {
    return (
      '<img LOADING ="lazy" src="' +
      value.img +
      '?w=100&h=100" width="40" height="40" alt="عکس ' +
      value.alt.replace("قیمت ", "") +
      '" title="عکس ' +
      value.alt.replace("قیمت ", "") +
      '" />'
    );
  }
  return "";
}

function linkMaker(value) {
  if (value.link != null) {
    return (
      'قیمت <a target="_blank" href="' +
      value.link +
      '" >' +
      value.name.replace("قیمت ", "") +
      "</a>"
    );
  }
  return value.name;
}
