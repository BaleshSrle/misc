//"use strict";

/* $("body").on("error", function () {
    $(this).css({ "font-family": "'Ubuntu', sans-serif", "background": "url('https://baleshevich.dobojcaffe.com/itp100/images/logo.png') no-repeat fixed left bottom" });
}); */

/*function login() {

}*/

/* function loadTvStation() {
    return window.open($("#TvStation").val());
}

function loadRadioStation() {
    return window.open($("#RadioStation").val());
}

function IzracunajNoviNovcaniIznos() {
    var h = $("#novcaniIznos").val();
    var k = $("#procenatIznos").val();
    var procenat = k / 100;
    var procenat2 = h * procenat;

    switch ($("#vrstaObracunaNovca").val()) {
        case "umanjenjeIznos":
            var rezUmanjenje = h - procenat2;
            $("#NoviNovcaniIznos").text("Novi novčani iznos umanjenje - " + rezUmanjenje.toFixed(2) + " KM.");
            break;
        case "uvecanjeIznos":
            var rezUvecanje = +h + +procenat2;
            $("#NoviNovcaniIznos").text("Novi novčani iznos uvećanje - " + rezUvecanje.toFixed(2) + " KM.");
    }
}

function IzracunajDividendu() {
    var d = $("#cijenaJedneAkcije").val();
    var f = $("#brojAkcija").val();
    var g = d * f;

    $("#iznosDividende").text("Očekivana vrijednost dividende iznosi " + g.toFixed(2) + " KM.");
}*/

/*function loadURL() {
    return $("#urlOutput").attr("src", $("#url").val());
}*/

/* function onSubmit(token) {
    document.querySelector("form#loginForm").submit();
    //$("form#loginForm").submit();
} */

/*function imgApply() {
    $("img#imgResult").attr({ "src": $("#imgUrl").val(), "loading": "lazy" }).height(355).css("transform", "rotate(" + $("#imgAngle").val() + "deg)").addClass("mx-auto d-block w-auto rounded-lg");
    //$("img#imgResult").attr({ "src": $("#imgUrl").val(), "loading": "lazy" }).height(355).css({"rotate": $("#imgAngle").val() + 'deg', "transform": "rotate("+$("#imgAngle").val()+"deg)"}).addClass("mx-auto d-block w-auto rounded-lg");
}

function playTwitchStreamer() {
    $("iframe#TwitchPlayer").attr({ "src": function (index, src) { return 'https://player.twitch.tv/?channel=' + $("select#TwitchUsername").val() + '&parent=' + location.host }, "allowfullscreen": "true" }).addClass("border-0 overflow-hidden rounded-lg");
    $("iframe#chat_embed").attr({ "src": function (index, src) { return 'https://www.twitch.tv/embed/' + $("select#TwitchUsername").val() + '/chat?parent=' + location.host }, "allowfullscreen": "true" }).height(500).addClass("w-100 border-0 overflow-hidden rounded-lg");
}

function playKickStreamer() {
    $("iframe#KickPlayer").attr({ "src": function (index, src) { return 'https://player.kick.com/' + $("select#KickUsername").val() }, "allowfullscreen": "true" }).addClass("border-0 overflow-hidden rounded-lg");
} */

$(document).ready(() => {
    console.info("Skripta za kontolnu tablu je pokrenuta.");
    const divInputGroup = $("div.input-group");
    // const localeOptions = { locale: "sr-Latn-BA", options: { dateStyle: "full", timeStyle: "short" } };
    const Url_CP = { Twitch: ["https://api.twitch.tv/", "https://passport.twitch.tv/", "https://www.twitch.tv/"], Accuweather: ["https://www.accuweather.com", "https://oap.accuweather.com"], Livescore: "https://www.livescore.bz", Wikimedia: ["https://meta.wikimedia.org/", "https://upload.wikimedia.org/"], Simpleicons: ["https://simpleicons.org/", "https://cdn.simpleicons.org/"], jsDelivr: ["https://www.jsdelivr.com/", "https://data.jsdelivr.com/"], AutiHrDjevojka: "https://www.auti.hr/djevojkadana/", Steam: "https://store.steampowered.com/" };
    const OxfordDictionary = { url: "https://www.oxfordlearnersdictionaries.com/external/images/widget_old", version: "2.3.82" };
    Object.assign(Version, { FlagIcons: "7.5.0" });
    /* function onSubmit(token) {
        document.querySelector("form#loginForm").submit();
    }*/
    $("head").each((i, e) => {
        $(e).children("title").before($("<meta>").attr({ "http-equiv": "refresh", "content": "1800" }));
        $(e).children("title").before($("<link>").attr({ "rel": "dns-prefetch", "href": Url_CP.jsDelivr[1] }), $("<link>").attr({ "rel": "dns-prefetch", "href": Url_CP.Twitch[0] }), $("<link>").attr({ "rel": "dns-prefetch", "href": Url_CP.Twitch[1] }), $("<link>").attr({ "rel": "dns-prefetch", "href": Url_CP.Wikimedia[0] }), $("<link>").attr({ "rel": "preconnect", "href": Url_CP.jsDelivr[1], "crossorigin": "anonymous" }), $("<link>").attr({ "rel": "preconnect", "href": Url_CP.AutiHrDjevojka, "crossorigin": "anonymous" }), $("<link>").attr({ "rel": "preconnect", "href": "https://mojtv.hr/tv-navigator/", "crossorigin": "anonymous" }), $("<link>").attr({ "rel": "preconnect", "href": Url_CP.Twitch[1], "crossorigin": "anonymous" }), $("<link>").attr({ "rel": "preconnect", "href": Url_CP.Wikimedia[1], "crossorigin": "anonymous" }), $("<link>").attr({ "rel": "canonical", "href": Url_CP.Simpleicons[0] }), $("<link>").attr({ "rel": "canonical", "href": "https://cybermap.kaspersky.com/en/widget" }), $("<link>").attr({ "rel": "canonical", "href": Url_CP.Accuweather[0] + "/sr/ba/doboj/35305/current-weather/35305" }), $("<link>").attr({ "rel": "canonical", "href": Url_CP.Livescore + "/sr-rs/" }), $("<link>").attr({ "rel": "canonical", "href": "https://naslovi.net/tehnologija/" }), $("<link>").attr({ "rel": "canonical", "href": Url_CP.Steam }), $("<link>").attr({ "rel": "canonical", "href": Url_CP.Twitch[2] }), $("<link>").attr({ "rel": "stylesheet", "href": Url.CDN[0] + "npm/flag-icons@" + parseInt(Version.FlagIcons, 10) + "/css/flag-icons.min.css", "crossorigin": "anonymous" }).one("error", function () { this.href = Url.CDN[1] + "ajax/libs/flag-icons/" + Version.FlagIcons + "/css/flag-icons.min.css" }), /*$.getScript("https://oap.accuweather.com/launch.js"), */$.getScript("https://widget.iqair.com/script/widget_v3.0.js")/*, $.getScript("https://www.google.com/recaptcha/api.js")*/);
        $(e).children("title").after($("<style></style>").text("#dictionarySelector160:hover {  background: url(" + OxfordDictionary.url + "/lang-hover.png?version=" + OxfordDictionary.version + ") !no-repeat; }\n#search-btn160:hover { background: url(" + OxfordDictionary.url + "/search-hover.png?version=" + OxfordDictionary.version + ") !important; }\n#search-btn160:active { background: url(" + OxfordDictionary.url + "/search-active.png?version=" + OxfordDictionary.version + ") !important;}"));
    });
    $("script#skin").text("var fm_inf_1 = 'Arial';");
    $("script[src*='vicevi']").parent("div").addClass("p-2 text-body");
    $("script[src*='mojtv']").slice(1).siblings("div").addClass("mx-2 my-3 px-1");
    $("div.accordion").delay("slow").fadeIn().addClass("mt-3");

    /*$("#loginModal").show(1).addClass("bg-secondary").modal({
        backdrop: 'static',
        keyboard: false,
        focus: true,
        show: true
    });*/
    /*$("#loginModal").on("hidden.bs.modal", function (event) {
        console.clear();
        "use strict";
    });*/
    $("div#loginModal").addClass("bg-secondary").modal({
        backdrop: 'static',
        keyboard: false,
        focus: true,
        show: true
    });
    /* window.addEventListener("keypress", (event) => {
        **if (event.which === 20) {
            alert("Caps Lock je uključen");
        }**
        *** var capsLockOn = event.getModifierState && event.getModifierState("CapsLock");
        if (event.getModifierState("CapsLock")) {
            alert("Caps Lock je uključen");
        }
    }); */
    $("#loginBtn").on("click", (event) => {
        switch ($("input#password").val()) {
            case "baleshevich88":
                console.clear();
                $("div#loginModal").modal("hide");
                $("div.toast").filter("#WebsiteStatusToast,#churchCalendarToast,#airQualityToast,#vicDanaToast").attr("data-autohide", false).toast("show");
                $("div#DjevojkadanaAutiHRToast.toast").attr("data-delay", "3500").toast("show");
                break;
            case "demo":
                console.clear();
                $("div#loginModal").modal("hide");
                $("div.toast").filter("#WebsiteStatusToast,#churchCalendarToast,#airQualityToast,#SIMCardDateToast,#vicDanaToast").attr("data-autohide", false).toast("show");
                $("div#DjevojkadanaAutiHRToast.toast").toast("hide").hide();
                $("a[title^='Boobpedia']").parent().hide();
                $("a[data-target='#sluzbeni'],a#djevojkaDanaBtn.nav-link").addClass("disabled");
                $("optgroup[label='Steamy Streamers']").attr("disabled", "disabled");
        }
    }).addClass("dropdown-item").attr("role", "button").removeAttr("target").text("Prijavljivanje").prepend($("<i></i>").addClass("bi bi-box-arrow-in-right pr-1"))/*.addClass("dropdown-item g-recaptcha").attr({ "role": "button", "data-sitekey": "6LfGtPspAAAAANIjkM8CHWkePJivd8DREQyCgQRS", "data-callback": "onSubmit", "data-action": "submit" }).removeAttr("target")*/;
    $("#loginResetBtn").on("click", (event) => {
        document.querySelector("form#loginForm").reset();
        $("input#password").trigger("focus");
    }).addClass("dropdown-item").attr("role", "button").removeAttr("target").text("Reset").prepend($("<i></i>").addClass("bi bi-eraser-fill pr-1"));
    /*$("#time,#weather,#livescore,#FIBAlivescore,#mailSettings,#imgRotate,#tvguide,#sluzbeni").modal({
        backdrop: 'static',
        keyboard: false,
        focus: false,
        show: false
    });*/
    $("div.collapse").each(function () {
        /*$(this).collapse({
            parent: "accordionControlPanel",
            toggle: false
        });*/
        $(this).filter("#index,#links,#blse,#tvguide2").attr("data-parent", "#" + $("div.accordion").attr("id")).siblings("div.card-header").addClass("py-2 border-bottom border-secondary");
        //$(this).filter("#index,#links,#blse,#tvguide2").siblings("div.card-header").addClass("py-2 border-bottom border-secondary");
        // $(this).filter(".navbar-collapse").attr("id", $("button.navbar-toggler").attr("data-target").replace("#", ""));
        $(this).filter(".navbar-collapse").attr("id", "navbarCollapse");
    });
    /* $("div#collapseTwitchStatus.collapse").collapse({
        parent: "#AccordionTwitchStatus",
        toggle: false
    });*/
    $("button#imgRotateApply").on("click", (event) => {
        $("div.col-md-7").wrapInner($("<img>").attr({ "src": $("#imgUrl").val(), "loading": "lazy" }).height(355).css("transform", "rotate(" + $("#imgAngle").val() + "deg)").addClass("mx-auto d-block w-auto rounded-lg"));
    }).addClass("btn btn-primary mb-2 mr-sm-2").attr("type", "button").text("Primjeni");
    $("button#loadRadioStation").on("click", (event) => window.open($("#RadioStation").val())).addClass("btn btn-info").attr("type", "button").append($("<i></i>").addClass("bi bi-broadcast"));
    $("button#loadTvStation").on("click", (event) => window.open($("#TvStation").val())).addClass("btn btn-info").attr("type", "button").append($("<i></i>").addClass("bi bi-tv"));
    $("button.navbar-toggler").attr({ "type": "button", "data-toggle": "collapse", "data-target": "#" + $("div.navbar-collapse").attr("id"), "aria-expanded": false, "aria-label": "Toggle navigation" }).wrapInner($("<span></span>").addClass("navbar-toggler-icon"));
    /* $("select#TwitchUsername").on("click", function () {
        const TwitchUsername = $("select#TwitchUsername").val();
        $("iframe#TwitchPlayer").attr({ "src": function (index, src) { return 'https://player.twitch.tv/?channel=' + TwitchUsername + '&parent=' + location.host + '&muted=true' }, "allowfullscreen": false }).addClass("border-0 overflow-hidden rounded-lg");
        $("iframe#chat_embed").attr({ "src": function (index, src) { return 'https://www.twitch.tv/embed/' + TwitchUsername + '/chat?parent=' + location.host }, "height": "463.5", "allowfullscreen": false }).addClass("w-100 border-0 overflow-hidden rounded-lg");
    }).addClass("form-control bg-dark"); */
    $("select#KickUsername").on("click", (event) => {
        $("iframe#KickPlayer").attr("src", (index, src) => 'https://player.kick.com/' + $("select#KickUsername").val() + '?muted=true&allowfullscreen=false').addClass("embed-responsive-item border-0 overflow-hidden rounded-lg");
    }).addClass("form-control bg-dark");
    $("select#url").on("click", (event) => {
        $("iframe#urlOutput").attr("src", $("#url").val());
    }).addClass("form-control bg-dark text-white");
    $("[src*='messages'],[src*='photos'],[src*='pagespeed'],[src$='.ico']:lt(5),[src*='licdn'],[src*='edgecdn'],[src*='teams'],[src*='vscode']:eq(1),[src*='wikimedia'],[src*='wpscdn'],[alt='SPC_logo'],[alt='iqAir_logo']").height(32);
    //$("[src*='simpleicons']").height(32);
    //$("img.devojkaCarouselIMG").addClass("mx-auto d-block w-auto rounded-lg").attr("loading", "lazy");
    $("img").each((i, e) => {
        //$(e).filter("[src*='website'],[src*='w3c']").attr("src", function (index, src) { return src + '&cacheSeconds=1800' });
        //$(e).filter("[src*='uptimerobot']").attr("src", function (index, src) { return src + '&cacheSeconds=3600' });
        //$(e).filter("[alt^='GitHub']").attr({ "src": function (index, src) { return src + '?logo=github&labelColor=181717' }, "loading": "lazy" });
        $(e).filter("[alt$='deployments']").attr({ "src": (index, src) => src + '&label=Deployments', "loading": "lazy", "crossorigin": "anonymous" });
        //$(e).filter("[src*='shields']").on("error", function() { this.src = this.src; });
    });
    $("img.AppBadge").each((i, e) => {
        const $img = $(e);
        const Logo = ($img.data("logo") ? String($img.data("logo")) : "").split(",").map(item => item.trim());
        const { PackageManager, Package, Channel, Label, LogoIco, LogoColor, LogoSize, Color } = { PackageManager: $img.data("packagemanager"), Package: $img.data("package"), Channel: $img.data("channel"), Label: encodeURIComponent($img.data("label")), LogoIco: Logo[0] || "", LogoColor: Logo[1] || "", LogoSize: Logo[2] || "", Color: $img.data("color") || "blue" };
        //const Branch = $img.data("branch");
        switch (PackageManager) {
            case "Debian":
                $img.attr({ "src": Url.Badges[0] + "debian/v/" + Package + "/stable?logo=" + LogoIco + "&logoColor=" + LogoColor + "&logoSize=" + LogoSize + "&label=" + Label + "%20%40%20Debian%20Packages&labelColor=a81d33&color=" + Color, "alt": "Shields.io Debian Package for " + decodeURIComponent(Label) }).wrap($("<a></a>").attr({ "href": "https://packages.debian.org/trixie/" + Package, "hreflang": "en", "target": "_blank", "rel": "external" }));
                break;
            case "Fedora":
                $img.attr({ "src": Url.Badges[0] + "fedora/v/" + Package + "/f45?logo=" + LogoIco + "&logoColor=" + LogoColor + "&logoSize=" + LogoSize + "&label=" + Label + "%20%40%20Fedora%20Packages&labelColor=51a2da&color=" + Color, "alt": "Shields.io Fedora Package for " + decodeURIComponent(Label) }).wrap($("<a></a>").attr({ "href": "https://packages.fedoraproject.org/search?query=" + Package + "&releases=Fedora+44", "hreflang": "en", "target": "_blank", "rel": "external" }));
                break;
            case "Flatpak":
                $img.attr({ "src": Url.Badges[0] + "flathub/v/" + Package + "?logo=" + LogoIco + "&logoColor=" + LogoColor + "&logoSize=" + LogoSize + "&label=" + Label + "%20%40%20Flathub&labelColor=4a90d9&color=" + Color, "alt": "Shields.io Flatpack Badge for " + decodeURIComponent(Label) }).wrap($("<a></a>").attr({ "href": "https://flathub.org/hr/apps/" + Package, "hreflang": "hr", "target": "_blank", "rel": "external" }));
                break;
            case "Snapcraft":
                $img.attr({ "src": Url.Badges[0] + "snapcraft/v/" + Package + "/" + Channel + "?logo=" + LogoIco + "&logoColor=" + LogoColor + "&logoSize=" + LogoSize + "&label=" + Label + "%20%40%20Snapcraft&labelColor=e95420&color=" + Color, "alt": "Snapcraft Badge for " + decodeURIComponent(Label) }).one("error", function () { this.src = Url.Badges[1] + "snapcraft/v/" + Package + "/amd64?icon=snapcraft&label=" + Label + "%20%40%20Snapcraft&labelColor=e95420&color=" + Color; }).wrap($("<a></a>").attr({ "href": "https://snapcraft.io/" + Package, "hreflang": "en", "target": "_blank", "rel": "external" }));
                break;
            case "Ubuntu":
                $img.attr({ "src": Url.Badges[0] + "ubuntu/v/" + Package + "/noble?logo=" + LogoIco + "&logoColor=" + LogoColor + "&logoSize=" + LogoSize + "&label=" + Label + "%20%40%20Ubuntu%20Packages&labelColor=e95420&color=" + Color, "alt": "Shields.io Ubuntu Package for " + decodeURIComponent(Label) }).wrap($("<a></a>").attr({ "href": "https://packages.ubuntu.com/noble/" + Package, "hreflang": "en", "target": "_blank", "rel": "external" }));
                break;
            default:
                $img.attr({ "src": Url.Badges[0] + "winget/v/" + Package + "?logo=" + LogoIco + "&logoColor=" + LogoColor + "&logoSize=" + LogoSize + "&label=" + Label + "%20%40%20winget&color=" + Color, "alt": "WinGet Badge for " + decodeURIComponent(Label) }).one("error", function () { this.src = Url.Badges[1] + "winget/v/" + Package + "?color=" + Color + "&icon=" + LogoIco + "&label=" + Label + "%20%40%20winget"; }).wrap($("<a></a>").attr({ "href": "https://winget.run/pkg/" + Package.replace(".", "/").replace(".sr", ""), "hreflang": "en", "target": "_blank", "rel": "external" }));
        }
        $img.attr({ "loading": (i === 0) ? "eager" : "lazy", "crossorigin": "anonymous" });
    });
    $("img.ExtensionBadge").each((i, e) => {
        const $img = $(e);
        const { Browser, ExtensionId, ExtensionLabel, ExtensionColor } = { Browser: $img.data("browser"), ExtensionId: $img.data("extension-id"), ExtensionLabel: encodeURIComponent($img.data("extension-label")), ExtensionColor: $img.data("extension-color") || "blue" };
        switch (Browser) {
            case "Chromium":
                $img.attr("src", Url.Badges[0] + "chrome-web-store/v/" + ExtensionId + "?logo=chromewebstore&logoColor=white&logoSize=auto&label=" + ExtensionLabel + "%20%40%20Chrome%20Web%20Store&labelColor=4285f4&color=" + ExtensionColor).one("error", function () { this.src = Url.Badges[1] + "chrome-web-store/v/" + ExtensionId + "?icon=chrome&label=" + ExtensionLabel + "%20%40%20Chrome%20Web%20Store&labelColor=4285f4&color=" + ExtensionColor; }).wrap($("<a></a>").attr({ "href": "https://chromewebstore.google.com/detail/" + ExtensionId, "target": "_blank", "rel": "external" }));
                break;
            case "Firefox":
                $img.attr("src", Url.Badges[0] + "amo/v/" + ExtensionId + "?logo=firefox&logoColor=white&logoSize=auto&label=" + ExtensionLabel + "%20%40%20Mozilla%20Add-ons&labelColor=ff7139&color=" + ExtensionColor).one("error", function () { this.src = Url.Badges[1] + "amo/v/" + ExtensionId + "?color=" + ExtensionColor + "&icon=firefox&label=" + ExtensionLabel + "%20%40%20Mozilla%20Add-ons&labelColor=ff7139"; }).wrap($("<a></a>").attr({ "href": "https://addons.mozilla.org/hr/firefox/addon/" + ExtensionId, "hreflang": "hr", "target": "_blank", "rel": "external" }));
                break;
            default:
                $img.attr("src", Url.Badges[1] + "visual-studio-marketplace/v/" + ExtensionId + "?icon=visualstudio&label=" + ExtensionLabel + "%20for%20VS%20Code&labelColor=007acc")/*.one("error", function () { this.src = Url.Badges[0] + "visual-studio-marketplace/v/" + ExtensionId + "?label=" + ExtensionLabel + "%20for%20VS%20Code&labelColor=007acc"; })*/.wrap($("<a></a>").attr({ "href": "https://marketplace.visualstudio.com/items?itemName=" + ExtensionId, "hreflang": "en", "target": "_blank", "rel": "external" }));
        }
        $img.attr({ "loading": (i === 0) ? "eager" : "lazy", "crossorigin": "anonymous" });
    });
    $("img.EOLBadge").each((i, e) => {
        const $img = $(e);
        const Label = ($img.data("label") ? String($img.data("label")) : "").split(",").map(item => item.trim());
        const { Product, Release, Query, Prefix, Logo, LabelTxt, LabelColor } = { Product: $img.data("product"), Release: $img.data("release"), Query: encodeURIComponent($img.data("query")), Prefix: encodeURIComponent($img.data("prefix") || ""), Logo: $img.data("logo") || "", LabelTxt: encodeURIComponent(Label[0] || ""), LabelColor: Label[1] || "" };
        //const Suffix = encodeURIComponent($img.data("suffix") || "");
        $img.attr({ "src": Url.Badges[0] + "badge/dynamic/json?url=https%3A%2F%2Fendoflife.date%2Fapi%2Fv1%2Fproducts%2F" + Product + "%2Freleases%2F" + Release + "&query=" + Query + "&prefix=" + Prefix + "&logo=" + Logo + "&label=" + LabelTxt + "&labelColor=" + LabelColor, "loading": (i === 0) ? "eager" : "lazy", "crossorigin": "anonymous" });
        (Logo != "") ? $img.attr("src", (index, src) => { return src + "&logoColor=white&logoSize=auto" }) : null;
    });
    $("img.ghActionsWorkflow").each((i, e) => {
        const $img = $(e);
        const { Package, Workflow, WorkflowLabel, Branch, Event } = { Package: $img.data("package"), Workflow: $img.data("workflow"), WorkflowLabel: $img.data("workflowlabel"), Branch: $img.data("branch") || "main", Event: $img.data("event") || "" };
        $img.attr({
            "src": Url.Badges[0] + "github/actions/workflow/status/" + Package + "/" + Workflow + ".yml?branch=" + Branch + "&event=" + Event + "&logo=githubactions&logoColor=white&logoSize=auto&label=GitHub%20Actions%20Workflow&labelColor=2088ff", "alt": "GitHub Actions Workflow - " + WorkflowLabel, "loading": (i === 0) ? "eager" : "lazy", "crossorigin": "anonymous"
        }).addClass("d-block mx-auto");
    });
    $("img.ghChecks").each((i, e) => {
        const $img = $(e);
        const { Package, Branch, JobName } = { Package: $img.data("package"), Branch: $img.data("branch") || "main", JobName: $img.data("jobname") || "" };
        $img.attr({ "src": Url.Badges[0] + "github/check-runs/" + Package + "/" + Branch + "?nameFilter=" + JobName + "&logo=github&logoColor=white&logoSize=auto&label=Checks%20" + JobName + "&labelColor=181717", "alt": "GitHub branch check runs", "loading": (i === 0) ? "eager" : "lazy", "crossorigin": "anonymous" }).addClass("d-block mx-auto").one("error", function () { this.src = Url.Badges[1] + "github/checks/" + Package + "/" + Branch + "/" + JobName + "?icon=github&label=Checks%20" + JobName + "&labelColor=181717"; });
    });
    $("img.ghCommitActivity").each((i, e) => {
        const $img = $(e);
        const { Period, PeriodLabel, Package } = { Period: $img.data("period"), PeriodLabel: $img.data("periodlabel"), Package: $img.data("package") };
        $img.attr({ "src": Url.Badges[0] + "github/commit-activity/" + Period + "/" + Package + "?logo=github&logoColor=white&logoSize=auto&labelColor=181717", "alt": "GitHub Commit Activity " + PeriodLabel, "loading": "lazy", "crossorigin": "anonymous" }).addClass("d-block mx-auto");
        (Period == "t") ? $img.one("error", function () { $(this).attr("src", Url.Badges[1] + "github/commits/" + Package + "?icon=github&labelColor=181717"); }) : null;
    });
    $("img.ghIssues").each((i, e) => {
        const $img = $(e);
        const { state, Package } = { state: Boolean($img.data("issueopen")), Package: $img.data("package") };
        $img.attr({ "loading": "lazy", "crossorigin": "anonymous" }).addClass("d-block mx-auto");
        (state === true) ? $img.attr({ "src": Url.Badges[0] + "github/issues/" + Package + "?logo=github&logoColor=white&logoSize=auto&label=Issues%20Open&labelColor=181717", "alt": "GitHub Issues Open" }).one("error", function () { this.src = Url.Badges[1] + "github/open-issues/" + Package + "?icon=github&label=Issues%20Open&labelColor=181717"; }).wrap($("<a></a>").attr({ "src": Url.GitHub + Package + "/issues", "hreflang": "en", "target": "_blank", "rel": "external" })) : $img.attr({ "href": Url.Badges[0] + "github/issues-closed/" + Package + "?logo=github&logoColor=white&logoSize=auto&label=Issues%20Closed&labelColor=181717", "alt": "GitHub Issues Closed" }).one("error", function () { this.src = Url.Badges[1] + "github/closed-issues/" + Package + "?icon=github&label=Issues%20Closed&labelColor=181717"; }).wrap($("<a></a>").attr({ "href": Url.GitHub + Package + "/issues?q=is%3Aissue%20state%3Aclosed", "hreflang": "en", "target": "_blank", "rel": "external" }));
    });
    $("img.ghLastCommit").each((i, e) => {
        const Package = $(e).data("package");
        $(e).attr({ "src": Url.Badges[0] + "github/last-commit/" + Package + "?logo=github&logoColor=white&logoSize=auto&labelColor=181717", "alt": "GitHub Last Commit", "loading": (i === 0) ? "eager" : "lazy", "crossorigin": "anonymous" }).addClass("d-block mx-auto").one("error", function () { this.src = Url.Badges[1] + "github/last-commit/" + Package + "?icon=github&labelColor=181717"; });
    });
    $("img.ghPR").each((i, e) => {
        const $img = $(e);
        const { Status, Package, Number } = { Status: Boolean($img.data("status")), Package: $img.data("package"), Number: $img.data("number") };
        $img.attr({ "loading": (i === 0) ? "eager" : "lazy", "crossorigin": "anonymous" }).wrap($("<a></a>").attr({ "href": Url.GitHub + Package + "/pull/" + Number, "hreflang": "en", "target": "_blank", "rel": "external" }));
        (Status === true) ? $img.attr({
            "src": Url.Badges[0] + "github/status/s/pulls/" + Package + "/" + Number + "?logo=github&logoColor=white&logoSize=auto&label=Pull%20Request%20Status%20%23" + Number + "&labelColor=181717", "alt": "GitHub PR Status #" + Number
        }) : $img.attr({
            "src": Url.Badges[0] + "github/pulls/detail/state/" + Package + "/" + Number + "?logo=github&logoColor=white&logoSize=auto&label=Pull%20Request%20Detail%20for%20%23" + Number + "&labelColor=181717", "alt": "GitHub PR Detail #" + Number
        });
    });
    $("img.giteaBadge").each((i, e) => {
        const $img = $(e);
        const Logo = ($img.data("logo") ? String($img.data("logo")) : "").split(",").map(item => item.trim());
        const { Package, URL, Sort, DisplayName, DateOrder, LogoIco, LogoColor, LogoSize, Label, Color } = { Package: $img.data("package"), URL: encodeURIComponent($img.data("url")), Sort: $img.data("sort"), DisplayName: $img.data("dispname"), DateOrder: $img.data("dateorder"), LogoIco: Logo[0] || "gitea", LogoColor: Logo[1] || "white", LogoSize: Logo[2] || "", Label: encodeURIComponent($img.data("label")), Color: $img.data("color") || "blue" };
        //const Prerelease = Boolean($(e).data("prerelease"));
        $img.attr({ "src": Url.Badges[0] + "gitea/v/release/" + Package + "?gitea_url=" + URL + "&sort=" + Sort + "&display_name=" + DisplayName + "&date_order_by=" + DateOrder + "&logo=" + LogoIco + "&logoColor=" + LogoColor + "&logoSize=" + LogoSize + "&label=" + Label + "&labelColor=609926&color=" + Color, "alt": "Badge for Gitea Package " + Package, "loading": (i === 0) ? "eager" : "lazy", "crossorigin": "anonymous" });
    });
    $("img.glTag").each((i, e) => {
        const $img = $(e);
        const Logo = ($img.data("logo") ? String($img.data("logo")) : "").split(",").map(item => item.trim());
        const { Package, URL, LogoIco, LogoColor, LogoSize, Label, Color } = { Package: encodeURIComponent($img.data("package")), URL: encodeURIComponent($img.data("url")), LogoIco: Logo[0] || "gitlab", LogoColor: Logo[1] || "white", LogoSize: Logo[2] || "", Label: encodeURIComponent($img.data("label")), Color: $img.data("color") || "blue" };
        $img.attr({ "src": Url.Badges[0] + "gitlab/v/tag/" + Package + "?gitlab_url=" + URL + "&logo=" + LogoIco + "&logoColor=" + LogoColor + "&logoSize=" + LogoSize + "&label=" + Label + "%20on%20GitLab&labelColor=fc6d26&color=" + Color, "alt": "GitLab Badge for " + $img.data("package"), "loading": (i === 0) ? "eager" : "lazy", "crossorigin": "anonymous" }).wrap($("<a></a>").attr({ "href": $img.data("url") + $img.data("package"), "target": "_blank", "rel": "external" }));
    });
    $("img.jsDelivr").each((i, e) => {
        const Package = $(e).data("package");
        $(e).attr({ "src": Url_CP.jsDelivr[1] + "v1/package/gh/" + Package + "/badge", "alt": "jsDelivr Badge for " + Package, "loading": (i === 0) ? "eager" : "lazy" }).addClass("d-block mx-auto img-fluid rounded-lg").one("error", function () { this.src = Url.Badges[1] + "jsdelivr/hits/gh/" + Package + "?color=e84d3d&icon=jsdelivr"; }).wrap($("<a></a>").attr({ "href": Url_CP.jsDelivr[0] + "package/gh/" + Package, "target": "_blank", "rel": "noopener noreferrer" }).addClass("navbar-brand"));
    });
    $("img.LinuxDistroBadge").each((i, e) => {
        const $img = $(e);
        const { Name, Edition, Color, Logo } = { Name: encodeURIComponent($img.data("name")), Edition: encodeURIComponent($img.data("edition")), Color: $img.data("color") || "fcc624", Logo: $img.data("logo") || "linux" };
        $img.attr({ "src": Url.Badges[0] + "badge/" + Name + "-" + Edition + "%2064--bit-" + Color + "?logo=" + Logo + "&logoColor=white&logoSize=auto", "loading": (i === 0) ? "eager" : "lazy", "crossorigin": "anonymous" }).one("error", function () { this.src = Url.Badges[1] + "static/" + Name + "/" + Edition + "%2064-bit/" + Color; });
    });
    $("img.simpleiconsCDN").each((i, e) => {
        const $img = $(e);
        const { IconName, IconVer, siteCDN } = { IconName: $img.data("name"), IconVer: $img.data("version"), siteCDN: Boolean($img.data("sitecdn")) };
        $img.attr({ "height": "32", "loading": (i === 0) ? "eager" : "lazy", "crossorigin": "anonymous" });
        (siteCDN === true) ? e.src = Url_CP.Simpleicons[1] + IconName + "?viewbox=auto" : e.src = Url.CDN[0] + "npm/simple-icons@" + IconVer + "/icons/" + IconName + ".svg";
    });
    $("img.UptimeRobotBadge").each((i, e) => {
        const $img = $(e);
        const Logo = ($img.data("logo") ? String($img.data("logo")) : "").split(",").map(item => item.trim());
        const Label = ($img.data("label") ? String($img.data("label")) : "").split(",").map(item => item.trim());
        const { Key, LogoIco, LogoColor, LogoSize, LabelTxt, LabelColor } = { Key: $img.data("key"), LogoIco: Logo[0], LogoColor: Logo[1] || "", LogoSize: Logo[2] || "", LabelTxt: encodeURIComponent(Label[0] || ""), LabelColor: Label[1] || "" };
        $img.attr({ "src": Url.Badges[0] + "uptimerobot/status/" + Key + "?logo=" + LogoIco + "&logoColor=" + LogoColor + "&logoSize=" + LogoSize + "&label=" + LabelTxt + "UptimeRobot%20status&labelColor=" + LabelColor + "&cacheSeconds=36000", "alt": "UptimeRobot status", "loading": (i === 0) ? "eager" : "lazy", "crossorigin": "anonymous" }).one("error", function () { this.src = Url.Badges[1] + "uptime-robot/status/" + Key + "?label=" + LabelTxt + "UptimeRobot%20status&labelColor=" + LabelColor + "&cacheSeconds=36000"; });
    });
    $("div.toast-header:eq(0),a.navbar-brand:eq(0)").prepend($("<img>").attr({ "src": Url.CDN[0] + "gh/BaleshSrle/baleshsrle.github.io/logo.png", "alt": "BaleshSrle Logo", "crossorigin": "anonymous" }).height(32));
    $("iframe[src*='naslovi']").attr("loading", "lazy").height(915).addClass("d-block mx-auto border-0 w-100").parent("div.modal-body").addClass("p-0");
    $("iframe[src*='crkvenikalendar']").attr("loading", "eager").addClass("my-0 mx-auto overflow-hidden border-0").width(200)/*.height(360).height("36.1vh")*/.parent("div").addClass("p-0");
    $("iframe[src*='pravoslavnikalendar']").attr("loading", "eager").addClass("m-0 overflow-hidden border-0 w-100").css({ "min-height": "54px", "max-height": "102px" }).parent("div.toast-body").addClass("p-2");
    $("div#DjevojkadanaAutiHRToast > div.toast-body").addClass("p-2").append($("<img>").attr({ "src": Url_CP.AutiHrDjevojka + "img/" + moment().format("YYYY-MM/DD") + ".jpg", "loading": "eager" }).addClass("mx-auto d-block img-fluid rounded-lg"));
    $("iframe").not("[src*='naslovi'],.steamWidget").addClass("d-block mx-auto border-0").attr("loading", "lazy");
    $("[src*='fibacarousel']").attr({ "src": function (index, src) { return src + '&amp;lng=en' }, "height": "263" }).addClass("w-100 overflow-hidden");
    //$("iframe[src*='blberza']").slice(0, 2).addClass("rounded-bottom");
    $("iframe[src*='blberza']").parent("div.card-body").slice(0, 2).addClass("bg-white rounded-bottom");
    $("iframe[src*='IssuerChart']").width(200).height(110).addClass("d-block mx-auto border-0 overflow-hidden rounded-lg").attr("loading", (i) => i === 0 ? "eager" : "lazy");
    $("iframe.steamWidget").each((i, e) => {
        const GameID = $(e).data("gameid");
        $(e).addClass("border-0 my-1").attr({ "src": Url_CP.Steam + "widget/" + GameID + "/", "loading": (i === 0) ? "eager" : "lazy" }).width(646).height(190);
    }).wrapAll($("<div></div>").addClass("d-flex flex-wrap justify-content-around"));
    /*$("div.col-auto").each((i, e) => {
        if (i % 2 === 0) {
            $(e).next("div.col-auto").addBack().wrapAll($("<div></div>").addClass("row"));
        }
    });*/
    /*$("div.col-auto:even").each((i, e) => {
        $(e).next("div.col-auto").addBack().wrapAll($("<div></div>").addClass("row"));
    });*/
    $("div.carousel").addClass("carousel-fade").carousel({
        interval: 3000,
        keyboard: false,
        ride: 'carousel',
        touch: false
    });
    $("div.carousel:eq(0) img").each((i, e) => {
        $(e).filter("[alt^='IP2Location'],[alt*='Vivaldi'],[alt$='Kit'],[alt*='W3Schools'],[alt^='AIMP'],[alt^='Boobpedia']").addClass("img-fluid my-4 my-md-3 rounded-lg");
        $(e).filter("[alt^='Simple'],[alt^='Simple']").addClass("img-fluid my-4 my-md-3");
        $(e).filter("[alt^='Joomla']").addClass("img-fluid my-4 my-md-2 rounded-lg");
        $(e).filter("[alt='Discord'],[alt='Bitdefender']").addClass("img-fluid my-3 my-md-0");
        $(e).filter("[alt*='TeamViewer']").addClass("img-fluid my-3");
        $(e).filter("[alt*='Community']").addClass("img-fluid my-1 my-md-0");
        $(e).filter("[alt='LibreOffice']").addClass("img-fluid");
        $(e).filter("[alt*='VLC'], [alt='Postman'],[alt$='OpenOffice'],[alt='Xubuntu'],[alt^='Poslovi']").css("max-height", "90px");
        $(e).filter("[alt^='NetLingo']").addClass("rounded-lg").css("max-height", "90px");
        $(e).attr("loading", (i === 0) ? "eager" : "lazy");
    }).addClass("border-0 d-block mx-auto");
    $("div#IQAirCarousel").css({ "width": "313px", "height": "100px" });
    $("nav.navbar").delay("slow").fadeIn().css({ "background-color": "#adb5bd", "padding": "2px 16px" });
    $("mark.bg-secondary,a#time_is_link,label:gt(2)").addClass("text-white");
    $("a#time_is_link,span[id$='z609'],span[id$='z600'],span[id$='z60a'],span[id$='z726'],span[id$='z716'],span[id$='z18a'],span[id$='z123'],span[id$='z12b']").css("font-size", "16px");
    // $("span").filter(".fi-au,.fi-ba,.fi-ca,.fi-de,.fi-eu,.fi-fr,.fi-es,.fi-gb,.fi-it,.fi-nz,.fi-ro,.fi-se,.fi-us,.fi-mx").addClass("mr-1");
    $("span.fi").not(".fi-au:first,.fi-eu:first,.fi-ca:first,.fi-us:first,.fi-xx:first").addClass("mr-1");
    $("span.fi-us").parents("div.card-header").siblings("ul").height(200).addClass("overflow-auto");
    $("i").each((i, e) => {
        $(e).filter(".bi-laptop,.bi-laptop,.bi-tablet,.bi-image,.bi-info-circle,.bi-snapchat,.bi-telegram,.bi-facebook,.bi-messenger,.bi-instagram,.bi-threads,.bi-whatsapp").css("font-size", "xx-large");
        //$(e).filter(".bi-sim-fill").eq((i === 0)).css("font-size", "x-large");
        $(e).filter(".bi-mailbox,.bi-headset,.bi-hourglass-split,.bi-globe,.bi-bug,.bi-kanban,.bi-stopwatch,.bi-briefcase,.bi-easel,.bi-shield").css("font-size", "larger").addClass("pr-1 align-middle");
        $(e).filter(".bi-router-fill").css({ "font-size": "medium", "margin-right": "2px" });
    });
    $("i.bi-sim-fill").each((i, e) => {
        (i === 0) ? $(e).css("font-size", "x-large") : $(e).css({ "font-size": "medium", "margin-right": "2px" });
    });
    $("i.bi-phone").each((i, e) => {
        (i === 0) ? $(e).css("font-size", "xx-large") : $(e).addClass("align-middle").css("font-size", "x-large");
    });
    $("button.btn-link").each((i, e) => {
        $(e).addClass("text-left text-white").attr({ "type": "bottom", "data-toggle": "collapse", "aria-expanded": "false", "aria-controls": $(e).attr("data-target").replace("#", "") });
        //$(e).parents("div.card-header").addClass("py-2 border-bottom border-secondary");
    });
    $("button.btn").filter(".btn-info,.btn-secondary:last").css({ "padding-top": "5px", "padding-bottom": "5px" });
    $("div.toast").each((i) => {
        $("div.toast").eq(i).attr({ "role": "status", "aria-live": "polite", "aria-atomic": "true" }).addClass("mb-2");
    }).wrapAll($("<div></div>").addClass("position-fixed").css({ "z-index": "5", "right": "0", "bottom": "56px" }).width(350));
    $("div.toast-header").each((i) => {
        $("div.toast-header").eq(i).addClass("py-0");
        $("div.toast-header").eq(i).children("strong").addClass("mr-auto");
        $("div.toast-header").eq(i).append($("<button></button>").addClass("close ml-2 mb-1").attr({ "type": "button", "data-dismiss": "toast", "aria-label": "Close" }).html("<span aria-hidden='true'>&times;</span>"));
    });
    $("div.toast-header").each(() => {
        $("div.toast-header > img").not(":eq(2)").addClass("mr-1");
        $("div.toast-header > img:eq(2)").addClass("mr-auto");
    })/*.addClass("py-0").append($("<button></button>").addClass("close ml-2 mb-1").attr({ "type": "button", "data-dismiss": "toast", "aria-label": "Zatvori" }).html("<span aria-hidden='true'>&times;</span>"))*/;
    $("div.toast-body").each(() => {
        $("div.toast-body").filter(":eq(0)").addClass("p-2");
        $("div.toast-body").find("li.list-group-item").addClass("px-2 py-1");
        $("div.toast-body").eq(2).addClass("py-2 px-3").css("width", "345px");
        $("div.toast-body").eq(3).addClass("p-1");
    });
    $("div.modal").each((i, e) => {
        $(e).attr("aria-labelledby", $(e).attr("id") + "Label");
        $(e).children("div").addClass("modal-dialog").attr("role", "document");
        $(e).filter("#mailSettings,#sluzbeni,#DeviceInfo,#SIMCardDate").children("div").addClass("modal-sm modal-dialog-centered");
        $(e).filter("#calculator").children("div").addClass("modal-dialog-centered");
        $(e).filter("#tvguide,#FamilyNotes").children("div").addClass("modal-lg modal-dialog-centered");
        $(e).filter("#time,[id^='Obracun'],#FujitsuLifeBookS751").children("div").addClass("modal-dialog-centered modal-dialog-scrollable");
        $(e).filter("#weather,#livescore,#TechNewsNasloviNET").children("div").addClass("modal-lg modal-dialog-centered modal-dialog-scrollable");
        $(e).filter("#FIBAlivescore,#imgRotate,#twitch,#kick,#CarService").children("div").addClass("modal-xl modal-dialog-centered modal-dialog-scrollable");
        $(e).filter("#time").children("div").addClass("mx-auto");
        $(e).filter("#steam_games, #programs").children("div").addClass("modal-dialog-centered modal-dialog-scrollable");
        $(e).filter("#calculator").find("div.modal-content").addClass("bg-dark border-dark");
        $(e).filter("#time,#mailSettings,#imgRotate,#DeviceInfo,#tvguide,#TechNewsNasloviNET,#sluzbeni,#twitch,#programs,#kick").find("div.modal-header").append($("<button></button>").addClass("close btn btn-danger my-0 ml-auto mr-0 py-2 text-white").attr({ "type": "button", "data-dismiss": "modal", "aria-label": "Zatvori" }).html("<span aria-hidden='true'>&times;</span>"));
        $(e).filter("#TechNewsNasloviNET,#steam_games,#twitch,#programs,#Obracun1Modal,#kick").find("div.modal-header").addClass("d-lg-none");
        $(e).filter("#time,#weather,#FIBAlivescore,#livescore,#mailSettings,#imgRotate,#DeviceInfo,#tvguide,#sluzbeni,#Obracun2Modal").find("div.modal-header").addClass("py-0 pr-0");
        $(e).filter("#TechNewsNasloviNET,#twitch,#kick").find(".modal-header").addClass("p-0");
        $(e).filter("#calculator").find("div.modal-header").addClass("px-1 pb-0");
        $(e).find("div").filter(".modal-header,.modal-footer").addClass("border-secondary");
        $(e).find("hr").addClass("border-secondary");
        $(e).filter("#loginModal").find("div.modal-header").addClass("py-1").append($("<h5></h5>").addClass("modal-title").text("Prijava na sistem"), $("<i></i>").addClass("bi bi-circle-fill text-danger ml-auto py-1"), $("<i></i>").addClass("bi bi-circle-fill text-primary py-1"), $("<i></i>").addClass("bi bi-circle-fill text-white py-1"));
        $(e).not("#loginModal").find("h5.modal-title").addClass("mt-1");
        $(e).filter("#tvguide,#programs").find("div.modal-body").addClass("p-0");
        $(e).filter("#sluzbeni,#steam_games,#CarService").find("div.modal-body").addClass("p-1");
        // $(e).filter("#steam_games").find("iframe").attr({ "width": "646", "height": "190" }).addClass("my-1");
        $(e).filter("#loginModal,#time,#imgRotate,#twitch,#calculator,#FujitsuLifeBookS751,#kick,#FamilyNotes").find("div.modal-body").addClass("p-2");
        //$(e).filter("#time").find("div.modal-body").addClass("py-2");
        $(e).filter("#time").find("div.card-body").addClass("p-2");
        // $(e).filter("#imgRotate").find("div.col-md-7").wrapInner($("<img>").attr("id", "imgResult"));
        $(e).filter("#mailSettings").find("div.modal-body").addClass("px-2 py-1");
        $(e).find("div.modal-footer").addClass("py-1");
        $(e).find("div.modal-footer").find("a").addClass("text-light");
        $(e).filter("#CarService").find("th:eq(2)").addClass("w-50");
        // $(e).filter("#CarService").find("td")/*.filter(":lt(2),:lt(8):gt(5),:lt(14):gt(11)")*/.(":eq(1),:eq(7),:eq(13),:eq(16),:eq(22)").addClass("align-middle");
        $(e).filter("#CarService").find("time:eq(0)").text(/*new Date(2024, 5, 18, 8, 53).toLocaleString(localeOptions.locale, localeOptions.options)*/moment("2024-06-18 08:53").format("dddd, DD. MMMM YYYY. HH:mm")).parent("td").addClass("align-middle").next().addClass("align-middle");
        $(e).filter("#CarService").find("time:eq(1)").text(/*new Date(2025, 0, 22, 15, 4).toLocaleString(localeOptions.locale, localeOptions.options)*/moment("2025-01-22 15:04").format("dddd, DD. MMMM YYYY. HH:mm")).parents("tr").attr({ "data-toggle": "tooltip", "data-placement": "top", "title": "Garancija 2 godine na akumulator" });
        $(e).filter("#CarService").find("time:eq(2)").text(/*new Date(2025, 0, 28, 14, 22).toLocaleString(localeOptions.locale, localeOptions.options)*/moment("2025-01-28 14:22").format("dddd, DD. MMMM YYYY. HH:mm")).parent("td").addClass("align-middle").next().addClass("align-middle");
        $(e).filter("#CarService").find("time:eq(3)").text(/*new Date(2025, 4, 23, 14, 16).toLocaleString(localeOptions.locale, localeOptions.options)*/moment("2025-05-23 14:16").format("dddd, DD. MMMM YYYY. HH:mm")).parents("tr").attr({ "data-toggle": "tooltip", "data-placement": "top", "title": "Nikada više odvesti auto kod Malog Deje i Mlađe na servis kočnica" });
        $(e).filter("#CarService").find("time:eq(4)").text(/*new Date(2025, 4, 24, 14, 0).toLocaleString(localeOptions.locale, localeOptions.options)*/moment("2025-05-24 14:00").format("dddd, DD. MMMM YYYY. HH:mm")).parent("td").addClass("align-middle").next().addClass("align-middle");
        $(e).filter("#CarService").find("time:eq(5)").text(/*new Date(2025, 7, 6, 12, 4).toLocaleString(localeOptions.locale, localeOptions.options)*/moment("2025-08-06 12:04").format("dddd, DD. MMMM YYYY. HH:mm")).parent("td").addClass("align-middle").next().addClass("align-middle");
        $(e).filter("#CarService").find("time:eq(6)").text(/*new Date(2026, 2, 3, 12, 15).toLocaleString(localeOptions.locale, localeOptions.options)*/moment("2026-03-03 12:15").format("dddd, DD. MMMM YYYY. HH:mm"));
        $(e).filter("#CarService").find("time:eq(7)").text(/*new Date(2026, 7, 4, 12, 20).toLocaleString(localeOptions.locale, localeOptions.options)*/moment("2026-08-04 12:20").format("dddd, DD. MMMM YYYY. HH:mm")).parent("td").addClass("align-middle").next().addClass("align-middle");
    }).attr({ "tabindex": "-1", "role": "dialog" });
    $("div.col-sm-8,output").addClass("pt-2");
    $("div.col-sm-8").addClass("px-2");
    $("div").filter(".row:first,.btn-group-vertical,.toast-body:eq(2),[name^='airvisual']").addClass("mx-auto");
    $("div.row > div.col").each((i, e) => {
        (i % 2 === 0) ? $(e).addClass("pr-md-1") : $(e).addClass("pl-md-1");
    });
    /* $("div#weatherforecast").append($("<a></a>").attr({ "href": "https://www.accuweather.com/sr/ba/doboj/35305/current-weather/35305", "hreflang": "sr-BA" }).addClass("aw-widget-legal"), $("<div></div>").attr({ "id": "awtd1504180838200", "data-locationkey": "35305", "data-unit": "c", "data-language": "sr", "data-useip": false, "data-uid": "awtd1504180838200", "data-editlocation": true }).addClass("aw-widget-36hour"), $("<script></script>").attr({ "src": "https://oap.accuweather.com/launch.js", "defer": "defer" }));*/
    /* $("div#livescore").append($("<script></script>").attr({ "type": "text/javascript", "src": "https://www.livescore.bz/api.livescore.0.1.js", "api": "livescore", "async": "async" }), $("<a></a>").attr({ "href": "https://www.livescore.bz/rs", "target": "_blank", "sport": "football(soccer)", "data-1": "today", "lang": "rs" }).text("Rezultati uživo")); */
    $("p.text-white-50.small:last,li.navbar-item:eq(3),li.navbar-item:eq(8)").addClass("d-none d-md-block");
    $("div.btn-group-vertical").each((i, e) => {
        $(e).eq(3).addClass("mw-100");
    }).addClass("my-1");
    $("div.card-deck").each((i, e) => {
        $(e).children("div.card:even").addClass("mr-xl-1");
        $(e).children("div.card:even").eq(2).addClass("d-none d-md-block");
        $(e).children("div.card:odd").addClass("ml-xl-1");
    });
    /*$("div.card").each((i, e) => {
        $(e).not($("[style^='background')")).addClass("bg-transparent border secondary");
    });*/
    //$("div.card").slice(0, 6).addClass("mx-1 my-2");
    $("div.card").not($("div.card[style^='background']")).addClass("bg-transparent border-secondary");
    /*$("div.card-header").each(() => {
        $("div.card-header").not(":eq(22),:eq(28)").addClass("py-2 text-white");
        $("div.card-header").filter(":eq(21),:eq(28)").addClass("pt-1 text-white");
        $("div.card-header").filter(":lt(6),:lt(23):gt(19),:lt(28):gt(23),:lt(34):gt(31)").addClass("border-bottom border-secondary");
        $("div.card-header").filter(":lt(19):gt(14),:eq(23),:eq(28),:lt(32):gt(29)").addClass("border-bottom border-dark");
        $("div.card-header").eq(14).addClass("border-bottom border-white");
        $("div.card-header").slice(30).addClass("text-center");
    });*/
    $("div#index").each((i, e) => {
        $(e).find("div.card-header:eq(0)").addClass("py-2 border-bottom border-white");
        $(e).find("div.card-header:gt(0)").addClass("py-2 border-bottom border-dark");
    });
    $("div#links").each((i, e) => {
        $(e).find("div.card-header").not(":eq(3)").addClass("py-2 border-bottom border-secondary");
        $(e).find("div.card-header:eq(3)").addClass("py-2 border-bottom border-dark");
    });
    $("div#blse div.card-header").addClass("py-2 border-bottom border-secondary text-center");
    /*$("div#blse").each((i, e) => {
        $(e).find("div.card-header:eq(2)").addClass("pt-1 text-white border-bottom border-secondary");
    });*/
    //$("iframe#TwitchPlayer").parents("div.col-sm").addClass("mt-2 px-0")
    //$("iframe#TwitchPlayer").parents("div.col-sm").addClass("pt-2 pl-0 pr-2")
    //$("div#TwitchChat").addClass("col-sm-3 collapse width mt-2 pl-1 pr-0");
    /* $("button[data-target='#TwitchChat']").on("click", (event) => {
        $("iframe#TwitchPlayer").parents("div.col-sm").toggleClass("pl-0 pr-1");
    }); */
    $("div#TwitchStatus, div#KickStatus").each((i, e) => {
        $(e).children("div.card-columns").addClass("mt-1");
        $(e).children("div.card").not(":last").addClass("mb-2");
        $(e).find("div.card-header").addClass("py-2 border-bottom border-secondary");
        $(e).find("ul.list-group").addClass("list-group-flush");
        // $(e).find("li.list-group-item").addClass("justify-content-between");
        // $(e).find("img").attr({ "src": function (index, src) { return src + '&style=plastic&logo=twitch&logoColor=white&logoSize=auto&labelColor=9146ff&cacheSeconds=60' }, "alt": "Twitch Status", "loading": "lazy" }).addClass("p-1").wrap($("<li></li>").addClass("list-group-item list-group-item-dark px-2 py-0 d-flex align-items-center justify-content-between"));
    });
    $("div#KickStatus > div.card-columns").addClass("container").css("column-count", "2");
    $("img.StreamBadge").each((i, e) => {
        const $img = $(e);
        const { Platform, Username, Label } = { Platform: $img.data("platform"), Username: $img.data("username"), Label: encodeURIComponent($img.data("label")) };
        switch (Platform) {
            case "Twitch":
                const streamerNames = ["Bebahan", "Joshshep18", "Shappys", "TBJZL", "Nalopia", "Berticuss", "Develique", "Loserfruit", "Aliythia", "Fasffy", "AngelMelly", "MaryyCherryy", "2bratty", "aziaa", "Crayator", "krysttl", "Danzie_Dee", "Kaztelle", "JFrostXS", "GYmedia", "dollysox", "Matt500x", "brodie", "KIKI", "itsmissblondie", "Behzinga", "miniminter", "freyzplayz", "TaliaMar", "geenelly", "Sweet_Anita", "littlebunny_x", "PerriKaryal", "VizuaLizah", "BadmanOnline", "LexieMariex", "IainStirling", "Syndicate", "angryginge13", "dannyaarons", "arthurtv", "elzthewitch", "LucarioLN", "Pernillamouritzen_", "BunnymonTV", "Lindsfry", "CHI_Kacee", "HailHeidi", "ItsCharlieVest", "Eveuh", "juliakins", "AileenSenpai", "Chess", "BotezLive", "DinaBelenkaya", "AnnaCramling", "BasedCode", "CodeItLive", "LinusTech", "ScammerPayback", "playapex", "Brawlhalla", "Call of Duty", "DCUniverseOnline", "Fortnite", "Halo", "MarvelRivals", "PlayOverwatch", "PUBG_BATTLEGROUNDS", "Rainbow6", "Trackmania", "Warcraft", "Warframe", "WorldofTanks", "WorldofWarships", "ParadoxInteractive", "PixelbyPixelStudios", "XboxOn", "QoSpades", "FerrariEsports", "FailArmy", "TheNicoleT", "JennaLynnMeowri", "Alinity", "alinitytv247", "JadetheJaguar", "firedancer", "janifest", "AuroraStarr", "xoDee", "Morgpie", "AMOURANTH", "peyzki", "sincerelyjuju", "luvstruck", "pinkwasabitv", "kaitviolet", "sashagrey", "PennyPaxParty", "AdrianaChechik_", "KaliRoses", "TheKylerQuinn", "allieraa", "BeNiceNatasha", "EmmaLayne", "EmmaLayneToo", "EmjayPlayss"/*, "BuccataX"*/, "ChickenWing_Candy", "lauralux", "itsmiabrookes", "NuFo", "ohKayBunny", "xoAeriel", "DevonJenelle", "kattpaccino", "LilyLouOfficial", "CoCoNova", "StrawberryTabby", "MyAustinWhite", "Mishamai", "Hannesschan", "tristinmays_", "TrishaHershberger", "PulpFictionally", "TaraBabcock", "taylorhws", "Taylor_Jevaux", "JuliaBurch", "whiptrax", "RachelKay", "AshleyNocera", "Bambib00", "athnessa", "iwasintheshower", "JenFoxxx", "itsBreckie", "parisxpower", "carmmiee", "Castaway", "Faith", "Ms_Tricky", "saweetheart", "AnisaJomha", "SkyeBlanchette", "evilmaman", "Kaceytron", "AriGameplays", "MerceGallardo", "thewildlatina", "VitaCelestine_", "TriviTV", "DanielaAzuaje_", "LaurenAlexis_x", "blinkxasmr", "XTASIAEGO", "XtasiaTV", "CharlParkesx", "Elina", "xCandyLashes", "QUINCY", "sophoulla", "kristinemaia", "Mellooow_", "GemmasTW", "ViaArthur", "thevalentinanappi", "LUXGRL", "Lylkae", "Kaellyn", "Linny", "LinnyNova", "NicolePeachy", "LolaaBrink", "KDRkitten", "lucyya"/*, "xXLauoaNXx"*/, "NeylaaRose", "Aryssa614", "xeniahelenaa", "di1araas", "llunaclark", "MarieMoone", "Mayichi", "noe9977", "perfilraro", "princesita1331", "SaraKroft", "SofiG", "samantra", "JasminAurora", "Gonsabellla", "Louisa_Khovanski", "mira", "mira_irl", "mirasjuicery"/*"miratv247"*/, "OLESYALIBERMAN"/*, "Sharishaxd"*/, "Ksenia_Noche", "saira", "MistieSage", "meowbuffy", "NataliaMav", "cobymj"];
                const selector = streamerNames.map(name => `[alt$='${name}']`).join(",");
                $img.attr({ "src": Url.Badges[0] + "twitch/status/" + Username + "?style=plastic&logo=twitch&logoColor=white&logoSize=auto&label=" + Label + "&labelColor=9146ff&cacheSeconds=60", "alt": "Twitch Status - " + Label, "loading": (i === 0) ? "eager" : "lazy", "crossorigin": "anonymous" }).addClass("p-1").wrap($("<li></li>").addClass("list-group-item list-group-item-dark px-2 py-0 d-flex align-items-center justify-content-between"));
                $img.filter(selector).after($("<snap></snap>").addClass("badge badge-dark").append($("<i></i>").addClass("bi bi-fire text-warning")));
                break;
            default:
                $img.attr({ "src": Url.Badges[0] + "badge/dynamic/json?url=https%3A%2F%2Fkick.com%2Fapi%2Fv1%2Fchannels%2F" + Username + "&query=%24.livestream.is_live&prefix=Live%3A%20&logo=kick&logoColor=white&logoSize=auto&label=" + Label + "&labelColor=53fc19&color=red&cacheSeconds=60", "alt": "Kick Status for " + Label, "loading": (i === 0) ? "eager" : "lazy", "crossorigin": "anonymous" }).addClass("p-1").wrap($("<li></li>").addClass("list-group-item list-group-item-dark px-2 py-0 d-flex align-items-center justify-content-between"));
        }
    }).parents("ul").each((i) => {
        ($("ul:eq(" + i + ")").children("li").length > 7) ? $("ul:eq(" + i + ")").addClass("overflow-auto").height(200) : $("ul:eq(" + i + ")").removeClass("overflow-auto");
    });
    //$("div[id^='Twitch']").addClass("collapse width");
    $("div.card-columns").parent("div.card-body").addClass("p-3");
    //$("div.card-columns").find("div.card-body").slice(12, 14).addClass("bg-white");
    $("h6.card-subtitle").addClass("mb-1 text-muted ubuntu-bold-italic");
    $("div.card-footer").addClass("border-top border-secondary text-muted text-right");
    $("div#aw-ad-container").remove();
    $("h2,h6:gt(1)").addClass("mb-0");
    $("p.card-text").filter(":eq(2),:eq(5),:eq(8),:eq(11)").addClass("mb-0")
    $("h6").slice(20).addClass("text-wrap");
    $("h6 > i.bi").addClass("mr-1");
    $("hr").slice(0, -2).addClass("my-2");
    divInputGroup.filter(":lt(3), :lt(6):gt(3)").addClass("mb-2");
    divInputGroup.filter(":eq(3), :gt(5)").addClass("mb-0");
    divInputGroup.filter(":eq(0)").addClass("border rounded");
    divInputGroup.slice(1, 3).addClass("mr-sm-2");
    divInputGroup.slice(4, 6).addClass("input-group-sm");
    $("ul.list-group.maintenance").each((i, e) => {
        $(e).children("li.list-group-item").addClass("list-group-item-dark px-2 py-0 flex-fill").filter(":first-of-type,:last-of-type").addClass("rounded-0");
        //$(this).children("li.list-group-item");
        $(e).find("img, object").addClass("d-block mx-auto");
    }).addClass("list-group-flush list-group-horizontal d-flex justify-content-around flex-wrap");
    $("ul.nav").each((i, e) => {
        $(e).parent().removeClass("py-2").addClass("pt-1");
        $(e).children().removeClass("px-2 py-1");
    }).addClass("d-flex flex-nowrap text-nowrap").css({ "overflow-y": "hidden", "overflow-x": "auto" }).attr("role", "tablist");
    $("ul[id$='List'] a").each((i, el) => {
        $(el).attr("aria-controls", $(el).attr("href").replace("#", ""));
    }).on("click", (e) => {
        e.preventDefault()
        $(e.currentTarget).tab("show");
    }).addClass("py-1").attr({ "data-toggle": "tab", "role": "tab" });
    $("div.tab-content").each(function (i, e) {
        $(e).eq(i).attr("id", $("ul.nav.nav-tabs").eq(i).attr("id") + "Content");
    });
    /*$("div.tab-pane").each((i) => {
        $("div.tab-pane").eq(i).attr({ "role": "tabpanel", "aria-labelledby": $("div.tab-pane").eq(i).attr("id") + "-tab" });
    });*/
    $("div.tab-pane").each((i, e) => {
        $(e).eq(i).attr({ "role": "tabpanel", "aria-labelledby": $(e).eq(i).attr("id") + "-tab" });
        $(e).filter("#NewAmountAfterPercetage").children("form").on("input", function () {
            var h = $("#novcaniIznos").val();
            var k = $("#procenatIznos").val();
            var procenat = k / 100;
            var procenat2 = h * procenat;

            switch ($("#vrstaObracunaNovca").val()) {
                case "umanjenjeIznos":
                    var rezUmanjenje = h - procenat2;
                    $("#NoviNovcaniIznos").text("Novi novčani iznos nakon umanjenja za " + k + "% iznosi " + rezUmanjenje.toFixed(2) + " KM.");
                    break;
                case "uvecanjeIznos":
                    var rezUvecanje = +h + +procenat2;
                    $("#NoviNovcaniIznos").text("Novi novčani iznos nakon uvećanja za " + k + "% iznosi " + rezUvecanje.toFixed(2) + " KM.");
            }
        });
        $(e).filter("#DividendCalculator").children("form").on("input", function () {
            var d = $("#cijenaJedneAkcije").val();
            var f = $("#brojAkcija").val();
            var g = d * f;

            $("#iznosDividende").text("Očekivana vrijednost dividende iznosi " + g.toFixed(2) + " KM.");
        });
        $(e).filter("#weatherforecast").append($("<a></a>").attr({ "href": Url_CP.Accuweather[0] + "/sr/ba/doboj/35305/current-weather/35305", "hreflang": "sr-BA" }).addClass("aw-widget-legal"), $("<div></div>").attr({ "id": "awtd1504180838200", "data-locationkey": "35305", "data-unit": "c", "data-language": "sr", "data-useip": false, "data-uid": "awtd1504180838200", "data-editlocation": true }).addClass("aw-widget-36hour"), $("<script></script>").attr({ "src": Url_CP.Accuweather[1] + "/launch.js", "defer": "defer" }));
        // $(e).filter("#livescore").append($("<script></script>").attr({ "type": "text/javascript", "src": Url_CP.Livescore + "/api.livescore.0.1.js", "api": "livescore", "async": "async" }), $("<a></a>").attr({ "href": Url_CP.Livescore + "/rs", "target": "_blank", "sport": "football(soccer)", "data-1": "today", "lang": "rs" }).text("Rezultati uživo"));
        $(e).filter("#livescore").append($("<iframe></iframe>").attr({ "src": "https://rezultati.com/", "loading": "lazy" }).addClass("w-100 border-0 overflow-hidden").css("min-height", "86.7vh"));
    });
    $("div.list-group").each(() => {
        $("div.list-group").has("a").filter(":lt(4):gt(1),:lt(11):gt(5)").addClass("list-group-horizontal");
        $("div.list-group").has("a").filter(":eq(4),:eq(6),:gt(10)").addClass("list-group-flush");
        $("div.list-group").has("a").filter(":eq(6),:gt(10)").addClass("overflow-auto");
        $("div.list-group").filter(":eq(5),:eq(13)").addClass("p-2");
        $("div.list-group").has("a").slice(7, 11).addClass("p-1");
        $("div.list-group > div").slice(2, -3).addClass("d-flex justify-content-center flex-wrap mx-auto");
        $("div.list-group > div").slice(-3).addClass("d-flex justify-content-center flex-nowrap mx-auto");
        $("div.list-group a.list-group-item").not("[href^='https'],[href^='device_look']").filter(":lt(9):gt(1),:gt(11)").addClass("list-group-item-action");
        $("div.list-group a[href^='https'].list-group-item").filter(":lt(47):gt(39),:gt(57)").addClass("list-group-item-action");
        $("div.list-group a.list-group-item").not("[href^='https']").eq(7).addClass("list-group-item-primary");
        //$("div.list-group a[href^='https'].list-group-item").slice(4, 9).addClass("list-group-item-primary");
        $("div.list-group a.list-group-item").not("[href^='https']").filter(":lt(10):gt(7)").addClass("list-group-item-secondary");
        //$("div.list-group a[href^='https'].list-group-item").slice(9, 11).addClass("list-group-item-secondary");
        $("div.list-group a.list-group-item").not("[href^='https']").eq(11).addClass("list-group-item-info");
        $("div.list-group a.list-group-item").not("[href^='https']").filter(":lt(7), :eq(10), :gt(11)").addClass("list-group-item-dark");
        $("div.list-group a[href^='https'].list-group-item").addClass("list-group-item-dark");
        $("div.list-group a.list-group-item").not("[href^='https']").eq(0).addClass("border-top-0");
        $("div.list-group a[href^='https'].list-group-item").eq(2).addClass("border-top-0");
        $("div.list-group:eq(6) a.list-group-item").filter(":first,:last").addClass("rounded-0");
    });
    $("li.navbar-item").each(() => {
        $("li.navbar-item").not(":eq(1)").children("a").slice(0, -1).addClass("nav-link").attr({ "href": "#", "role": "button", "data-toggle": "modal", "aria-pressed": true });
        $("li.navbar-item i").attr("role", "img").css("font-size", "x-large").addClass("d-inline-block align-middle");
        $("li.navbar-item span").addClass("pl-1 d-md-none");
    });
    $("div.dropdown-menu:gt(0) > a").not("[data-toggle='collapse']").addClass("dropdown-item").attr("role", "button");
    //$("a").filter("#time_is_link,.list-group-item,.navbar-brand:eq(1),.btn").not("[data-toggle='collapse'],[data-toggle='modal'],.nav-link").attr("target", "_blank");
    $("a[href^='https']").each(() => {
        $("a[href^='https']").filter("#time_is_link, .card-link").addClass("text-light");
        $("a[href^='https'].btn").filter(":lt(7):gt(4),:eq(10),:gt(11)").addClass("btn-primary");
        $("a[href^='https'].btn").filter(":lt(5),:eq(11)").addClass("btn-secondary");
        $("a[href^='https'].btn").eq(9).addClass("btn-success");
        $("a[href^='https'].btn").eq(7).addClass("btn-light");
        $("a[href^='https'].btn").eq(8).addClass("btn-dark");
        $("a[href^='https'].btn").slice(10, 12).addClass("m-1");
    }).attr("target", "_blank");
    $("a[href^='device_look']").addClass("list-group-item-action").attr({ "role": "button", "target": "_blank" });
    $("a[href$='Carousel.html']").addClass("dropdown-item").attr("target", "_blank");
    //$("a.card-link").addClass("text-light");
    $("a[href='#google'],div#google").css("background-color", "#4285f4");
    $("a[href='#microsoft'],div#microsoft").css("background-color", "#5e5e5e");
    $("a[href*='sr']").not(":lt(15):gt(8), :eq(30), :eq(33)").attr("hreflang", "sr");
    $("a[href*='hr']").not(".btn,.list-group-item").attr("hreflang", "hr");
    $("a[data-toggle='collapse']").each((_, e) => {
        $(e).attr({ "aria-controls": $(e).attr("href").replace("#", ""), "aria-expanded": false });
    });
    $("a.FujitsuLifeBookS751Driver").each((_, e) => {
        const { SoftwareID, SoftwareName } = { SoftwareID: $(e).data("softwareid"), SoftwareName: $(e).data("softwarename") };
        $(e).attr({ "href": "https://support.ts.fujitsu.com/IndexDownload.asp?SoftwareGuid=" + SoftwareID, "hreflang": "en", "target": "_blank", "rel": "external" }).text(SoftwareName).addClass("list-group-item list-group-item-action");
    }).slice(0, 5).addClass("list-group-item-primary").add($("a.FujitsuLifeBookS751Driver").slice(5, 7)).filter(":not(.list-group-item-primary)").addClass("list-group-item-secondary");
    $("form[action*='cambridge']").attr({ "method": "get", "target": "_blank" }).addClass("mx-auto px-3 py-1").children("table").addClass("mx-auto py-2").css({ "font-family": "Arial,Helvetica,sans-serif", "font-size": "10px", "background": "#1d2a57", "border-collapse": "collapse", "border-spacing": "0", "background-image": "linear-gradient(to right, #0f193d,#2c2f62,#1a2753)", "margin-top": "7px", "margin-bottom": "7px" }).width(150);
    $("form#oldform").attr({ "action": $("select#dictionary-selector").val(), "method": "get", "name": "oldform", "target": "_blank" }).addClass("d-inline-block").css("margin", "46px 0 0 10px").parent("div").addClass("d-block mx-auto").css({ "border-color": "#000", "border-width": "1px", "background": "url('" + OxfordDictionary.url + "/widget160.png?version=" + OxfordDictionary.version + "')no-repeat" }).width(160).height(80).end().children("div#dictionarySelector160").addClass("float-left p-0").css({ "overflow-x": "hidden", "margin-top": "1px" }).width(23).height(24).siblings("div").addClass("float-left").height(25);
    $("input:lt(6),select:not([id$='Username'],[id='dictionary-selector'])").addClass("form-control");
    $("input[type='number']:lt(2),select:eq(2)").filter(".form-control").addClass("form-control-sm");
    $("body,select[id$='Username'],div.modal-content:not(:eq(10))").addClass("bg-dark text-white");
    $("input[type='number']").each((_, e) => {
        $(e).filter("#novcaniIznos,#cijenaJedneAkcije").attr("inputmode", "decimal");
        $(e).filter("#procenatIznos,#brojAkcija").attr("inputmode", "numeric");
    });
    $("input[type='url']").attr("inputmode", "url");
    $("option.tv").each((_, e) => {
        const Channel = $(e).data("channel").split(",").map(item => item.trim());
        switch ($(e).data("service")) {
            case "FB":
                $(e).attr("value", "https://www.facebook.com/watch/" + Channel[0]).text(Channel[1]);
                break;
            case "YT":
                $(e).attr("value", "https://www.youtube.com/" + Channel[0] + "/live").text(Channel[1]);
        }
    });
    $("table.table").each((i, e) => {
        $(e).addClass("table-sm table-hover text-center mb-0").children("caption").css("caption-side", "top").addClass("py-2").end().wrap($("<div></div>").addClass("table-responsive"));
        (i === 2) ? $(e).addClass("table-striped") : $(e).addClass("table-dark");
        // $(e).find("td").has("br:eq(12)").addClass("align-middle");
        // $(e).find("td").has("br").siblings("td").not(":eq(1),:eq(5),:eq(7),:eq(11),:eq(13),:eq(15),:lt(21):gt(18),:eq(24),:eq(27),:eq(29),:lt(33):gt(30),:eq(35),:eq(46)").addClass("align-middle");
        // $(e).find("th").has("br").siblings("th").addClass("align-middle");
        // $(e).find("td").has("br").siblings("td").addClass("align-middle");
        // $(e).find("img[src*='logo']").attr("src", function (index, src) { return src + '&logoColor=white' });
        // $(e).find("img[src*='logo']").not("[src*='logo=nodedotjs'],[src*='logo=vlcmediaplayer'],[src*='logo=epicgames'],[src*='logo=ubisoft'],[src*='logo=bitdefender']").attr("src", function (index, src) { return src + '&logoSize=auto' });
    });
    /* $("th").each((i) => {
        if ($("th").eq(i).children("img").length > 1) {
            $("th").eq(i).children("img").not(":last").after("<br>");
            $("th").eq(i).has("br").siblings("th").addClass("align-middle");
        }
    }); */
    $("th").each((i) => {
        ($("th").eq(i).find("img").length > 1) ? $("th").eq(i).has("br").siblings("th").addClass("align-middle") : null;
    });
    $("td").each((i) => {
        ($("td").eq(i).find("img").length > 1) ? (/*$("td").eq(i).find("img").parent("a").not(":last").after("<br>"), */$("td").eq(i).find("img").parent("a").not(":last").after("<br>"), $("td").eq(i).has("br").siblings("td").not(":empty").addClass("align-middle")) : null;
    });
    //document.cookie = "lang=sr; max-age=604800";
});  
