console.info("Skripta za web sajt je pokrenuta.");

jQuery(($) => {
    Url.CDN.push("https://cdn.simpleicons.org/");
    Object.assign(Url, { WOT: ["https://static.mywot.com/", "https://www.mywot.com/"], MicrosoftSupport: "https://support.microsoft.com/sr-latn-rs/help/", Linux: ["https://mxlinux.org/", "https://www.debian.org/"], IP2Location: ["https://www.ip2location.com/", "https://tools.ip2location.com/"], MUPRSpske: "https://mup.vladars.rs/" });
    const GitHubUrl = "https://raw.githubusercontent.com/";
    const MUPRSrpskeCyberText = "MUP R. Srpske - Uprava krim. policije - Jedinica za visokotehnološki kriminalitet";
    const TeamViewerQSText = "TeamViewer za Podršku na daljinu";
    $.getScript("https://keepandroidopen.org/banner.js?size=mini&id=KAOalert&hidebutton=on");
    switch (location.pathname) {
        case "/it_news.html":
        case "/drivers.html":
        case "/mini_service.html":
        case "/support.html":
        case "/web_design.html":
        case "/github_projects.html":
        case "/blog.html":
        case "/contact.html":
        case "/404.html":
            $("head").each(function () {
                $(this).prepend($("<meta>").attr({ "name": "mobile-web-app-capable", "content": "yes" }), $("<meta>").attr({ "name": "apple-mobile-web-app-capable", "content": "yes" }), $("<meta>").attr({ "name": "msvalidate.01", "content": "6605C60582C09EBF05D19C7AA9FF5496" }), $("<meta>").attr({ "name": "msvalidate.01", "content": "78FE17549C9303A86665F2ECA50117F0" }), $("<meta>").attr({ "name": "google-site-verification", "content": "cFg281al1tonGR827hLOMjiF1v-OjzuWS7nYOHCgxgA" }), $("<meta>").attr({ "name": "wot-verification", "content": "13f1e38cf44480f6feee" }), $("<meta>").attr({ "name": "norton-safeweb-site-verification", "content": "pofkh9sr3qjpu47evek-cna-t1f48yawpkz7mj20baj2eu2y22swvcipivgni0sv9eosd7402ko30s2bq7ip7mr8pg7co-2locptqg-e3kniin48fy1ium1kjxn76tr-" }), $("<meta>").attr({ "name": "avgthreatlabs-verification", "content": "32fe796e7c8dd69cd046f4e24ef2f6a1a579b717" }));
                $(this).append($("<link>").attr({ "rel": "author", "href": "humans.txt" }));
            });
    }
    $("head").each((i, e) => {
        $(e).prepend($("<base>").attr("href", location.origin));
        // $(this).prepend("<base href=file:///D:/company/>");
        $(e).append($("<meta>").attr({ "name": "copyright", "content": "DobojCaffe.com & Servis računara &quot;BALEŠEVIĆ&quot; &copy;" + year }), $("<meta>").attr({ "name": "GENERATOR", "content": "Visual Studio Code 1.148.0" }));
        $(e).append($.getScript(Url.WOT[0] + 'website_owners_badges/websiteOwnersBadge.js'));
    });
    ($("li.nav-item.dropdown").hasClass("active")) ? /*$("head").prepend($("<title></title>").text(".::Servis računara B@LESHEVICH:: - ::" + $("li.breadcrumb-item:eq(1)").text() + ":: - ::" + $("li.breadcrumb-item:last").text() + "::."))*/document.title = ".::Servis računara B@LESHEVICH:: - ::" + $("li.breadcrumb-item:eq(1)").text() + ":: - ::" + $("li.breadcrumb-item:last").text() + "::." : /*$("head").prepend($("<title></title>").text(".::Servis računara B@LESHEVICH:: - ::" + $("li.breadcrumb-item:last").text() + "::."));*/ document.title = ".::Servis računara B@LESHEVICH:: - ::" + $("li.breadcrumb-item:last").text() + "::.";
    $("div.card#hosting_banner > div.card-body").children("a").attr({ "hreflang": "sr-YU", "target": "_blank", "rel": "alternate" }).wrapInner($("<img>").addClass("d-block mx-auto img-fluid").attr({ "alt": "Web hosting by DobojCaffe.com", "loading": "eager", "crossorigin": "anonymous" }));
    (moment().isBetween(year + "-01-16", year + "-12-02", undefined, "[]")) ? $("div.card#hosting_banner img").attr("src", Url.CDN[0] + "gh/BaleshSrle/misc/banner/img/docaffe.jpg").one("error", function () { this.src = GitHubUrl + "BaleshSrle/misc/refs/heads/main/banner/img/docaffe.jpg" }) : $("div.card#hosting_banner img").attr("src", Url.CDN[0] + "gh/BaleshSrle/misc/banner/img/dobojcaffe.png").one("error", function () { this.src = GitHubUrl + "BaleshSrle/misc/refs/heads/main/banner/img/dobojcaffe.png" });
    $("header").each((i, e) => {
        $(e).children("a").addClass("text-decoration-none text-body ml-md-1").prepend($("<img>").addClass("border-0 img-fluid").css("margin", "3px 0px").attr({ "src": "images/baleshevichcompany2.png", "alt": "Servis računara 'BALEŠEVIĆ'" }));
        $(e).find("p").addClass("small ml-md-1").text("Uvijek u službi korisnika i računara");
    }).addClass("mb-sm-0 py-sm-2 overflow-hidden");
    $("ol.breadcrumb").each((i, e) => {
        $(e).addClass("mb-1 py-1").children().last().addClass("active").attr("aria-current", "page");
    });
    $("nav.navbar").each((i, e) => {
        $(e).addClass("navbar-expand-sm navbar-dark bg-primary py-sm-1").children("button").addClass("navbar-toggler").attr({ "type": "button", "data-toggle": "collapse", "data-target": "#" + $("div.navbar-collapse").attr("id") }).wrapInner($("<span></span>").addClass("navbar-toggler-icon"));
    });
    $("li.nav-item").each(() => {
        $("li.nav-item:eq(0)").html("<a class='nav-link' href='index.html'><i class='bi bi-house pr-1'></i>Početna</a>");
        $("li.nav-item:eq(1)").html("<a class='nav-link' href='it_news.html'><i class='bi bi-newspaper pr-1'></i>Vijesti</a>");
        $("li.nav-item:eq(2)").addClass("d-none d-md-block").html("<a class='nav-link' href='drivers.html'><i class='bi bi-disc-fill pr-1'></i>Drajveri</a>");
        $("li.nav-item:eq(3)").addClass("dropdown").html("<a class='nav-link dropdown-toggle' data-toggle='dropdown' href='#' id='navbardrop'>Usluge</a><div class='dropdown-menu'><a class='dropdown-item' href='mini_service.html'><i class='bi bi-wrench pr-1'></i>Mini servis</a><a class='dropdown-item' href='support.html'><i class='bi bi-headset pr-1'></i>Podrška</a><a class='dropdown-item' href='web_design.html'><i class='bi bi-code-slash pr-1'></i>Izrada web sajtova</a><a class='dropdown-item' href='github_projects.html'><i class='bi bi-github pr-1'></i>GitHub projekti</a></div>");
        $("li.nav-item:eq(3) > a").on("click", (event) => {
            $("div.dropdown-menu").addClass("mt-md-n1");
        });
        $("li.nav-item:eq(4)").addClass("d-none d-md-block").html("<a class='nav-link' href='https://1drv.ms/f/s!Ap_NgLjjdst_hF1G61KtOFOu6d6O' target='_blank'><i class='bi bi-cloud-download pr-sm-1'></i>Preuzimanje</a>");
        $("li.nav-item:eq(5)").html("<a class='nav-link' href='blog.html'><i class='bi bi-wordpress pr-1'></i>Blog</a>");
        $("li.nav-item:eq(6)").html("<a class='nav-link' href='https://photos.app.goo.gl/b4ypN3f8FY2OTc2r1' target='_blank'><i class='bi bi-images pr-1'></i>Smiješne slike</a>");
        $("li.nav-item:eq(7)").html("<a class='nav-link' href='contact.html'><i class='bi bi-telephone-inbound-fill pr-1'></i>Kontakt</a>");
        $("li.nav-item:eq(8)").html("<a class='nav-link' href='sitemap.xml'><i class='bi bi-diagram-3-fill pr-1'></i>Mapa sajta</a>");
    });
    $("img").filter("[src*='style=for-the-badge'],[alt$='Ubuntu'],[alt='IP2Location'],[alt^='Joomla']:gt(0)").addClass("rounded-lg");
    //$("img[src*='style=for-the-badge']:gt(0)").attr("src", function (index, src) { return src + '&logoSize=auto' });
    /* $("main").each(function () {
        $(this).find("img").addClass("border-0").css("margin", "3px 0px");
        $(this).find("img").parents("div.card-body").addClass("px-2");
        //$(this).find("a").not(".btn").attr("target", "_blank");
    }).addClass("container-fluid overflow-hidden mx-auto");*/
    $("main").addClass("container-fluid overflow-hidden mx-auto").css("min-height", "72.2vh").find("img").addClass("border-0").css("margin", "3px 0px").parents("div.card-body").addClass("px-2");
    $("div.col-sm-3.col-xl-2").each((i, e) => {
        $(e).filter(":first").addClass("my-1 pr-md-2");
        $(e).filter(":last").addClass("my-1 pl-md-2");
        $(e).children().addClass("my-1 shadow-sm");
    });
    $("div").each((i, e) => {
        $(e).filter(".github-box.repo, .wot-badge").addClass("shadow-sm");
        $(e).filter("#countdown").parents(".card").addClass("bg-danger font-weight-bold text-white");
        $(e).filter("#microsoft").parents(".card").addClass("d-none d-md-block")/*.height(131.94)*/;
        $(e).filter("#linux").parents(".card").addClass("d-none d-md-block");
        $(e).filter("#linux, #internet").addClass("my-3")/*.parents(".card").height(228)*/;
        //$(e).filter("#microsoft,#linux,#internet").find("img").css("max-width", "180px").addClass("d-block mx-auto h-auto");
        //$(e).filter("#MediaPlayer,#WebBrowser,#microsoft,#linux,#internet").find("carousel-item:first-child").addClass("active");
        $(e).filter("#MinOfInteriorSrpskaCyber").children("div.card-body").wrapInner($("<a></a>").attr({ "href": Url.MUPRSpske + "vtk-lat/", "hreflang": "sr-BA", "target": "_blank" }).append($("<img>").attr({ "src": /*"images/vtk.png"*/Url.MUPRSpske + "cir/template/img/services/cyber.png", "alt": MUPRSrpskeCyberText, "title": MUPRSrpskeCyberText }).addClass("d-block mx-auto img-fluid")/*.css("width", "180")*/));
        $(e).filter("#speedtest_banner").children("div.card-body").append($("<object></object>").attr({ "data": Url.Badges[0] + "badge/Speedtest%20by%20Ookla-141526?style=for-the-badge&logo=speedtest&logoSize=auto&link=https%3A%2F%2Fspeedtest.net", "name": "Provjerite brzinu svog Interneta" }).addClass("rounded-lg d-block mx-auto img-fluid"));
    });
    //$("div.col-sm-6.col-xl-8").addClass("my-2 px-md-2");
    $("article").each((i, e) => {
        $(e).find("a[href^='https']").attr("target", "_blank").not("[rel]").attr("rel", "external");
        $(e).children("iframe").addClass("border-0 w-100").height(741);
        $(e).find("ul").addClass("list-group list-group-flush").children("li").addClass("list-group-item");
        $(e).find("img[src*='teamviewer']").attr({ "width": "200", "height": "125", "alt": TeamViewerQSText, "title": TeamViewerQSText, "loading": "lazy", "crossorigin": "anonymous" }).addClass("border border-0 img-fluid d-block").removeAttr("style").after($("<span></span>").addClass("text-white font-weight-bold text-center position-absolute d-block").css({ "top": "74.5px", "cursor": "pointer", "font": "15px Arial", "line-height": "1.2em" }).width(190).text("Korištenje TeamViewer-a za Podršku na daljinu!")).parents("div:first").width(200).height(125).addClass("position-relative mx-auto my-3");
        $(e).find("img").filter("[src*='Code'],[src*='html5'],[src*='CSS3'],[src*='fontawesome']").addClass("mx-1 my-0 align-middle").removeAttr("style");
        $(e).find("img").filter("[src*='ccleaner'],[src*='Joomla'],[src*='wordpress'],[src*='bootstrap'],[src*='jquery'],[src*='ablon']").addClass("ml-1 my-0 align-middle").removeAttr("style");
        $(e).find("i.bi-skype").addClass("text-muted");
        $(e).children("div.carousel").addClass("slide carousel-fade").attr({ "data-touch": false, "data-ride": "carousel" });
    }).addClass("col-sm-6 col-xl-8 my-2 px-md-2");
    // $("p.small").each((i, e) => {
    //     $(e).find("img").filter("[alt$='Visual Studio Code'],[alt$='HTML5'],[alt$='CSS3'],[alt$='Font Awesome']").addClass("my-0 mx-1 align-text-top").removeAttr("style");
    //     $(e).find("img.StaticBadge").filter("[alt$='Joomla'],[alt$='Bootstrap'],[alt$='WordPress'],[alt$='jQuery'],[alt$='šablon']").addClass("my-0 ml-1 align-text-top").removeAttr("style");
    //     $(e).children("i.bi-skype").addClass("text-muted");
    // });
    $("object[name='CCleaner'],img[alt$='CCleaner']").addClass("my-0 ml-1 align-text-top").removeAttr("style");
    $("div.carousel").filter("#MediaPlayer, #WebBrowser, #microsoft").carousel({
        interval: 3000,
        keyboard: false,
        ride: "carousel",
        touch: false
    }).addClass("slide carousel-fade my-3");
    $("div#MediaPlayer.carousel").each((i, e) => {
        $(e).wrapInner($("<div></div>").addClass("carousel-inner").append($("<div></div>").addClass("carousel-item active"), $("<div></div>").addClass("carousel-item"), $("<div></div>").addClass("carousel-item")));
        $(e).find("div.carousel-item:eq(0)").append($("<object></object>").attr({ "data": Url.Badges[0] + "badge/Get%20VLC%20media%20player-ff8800?style=for-the-badge&logo=vlcmediaplayer&logoColor=white&logoSize=auto&link=https%3A%2F%2Fwww.videolan.org%2Fvlc%2Findex.sr.html", "name": "Get VLC media player - It plays, it streams, it kills WiMPs!!" }).addClass("rounded-lg border-0 d-block mx-auto img-fluid").css("margin", "3px 0px"));
        $(e).find("div.carousel-item:eq(1)").append($("<object></object>").attr({ "data": Url.Badges[0] + "badge/Get%20Winamp-f93821?style=for-the-badge&logo=winamp&logoColor=white&logoSize=auto&link=https%3A%2F%2Fwinamp.com%2Fplayer", "name": "Download Winamp Player" }).addClass("rounded-lg border-0 d-block mx-auto img-fluid").css("margin", "3px 0px"));
        $(e).find("div.carousel-item:eq(2)").append($("<object></object>").attr({ "data": Url.Badges[0] + "badge/Download%20Spotify-1ed760?style=for-the-badge&logo=spotify&logoColor=white&logoSize=auto&link=https%3A%2F%2Fwww.spotify.com%2Frs-sr%2Fdownload%2Fwindows%2F", "name": "Windows Download - Spotify" }).addClass("rounded-lg border-0 d-block mx-auto img-fluid").css("margin", "3px 0px"));
    });
    $("div#WebBrowser.carousel").each((i, e) => {
        $(e).wrapInner($("<div></div>").addClass("carousel-inner").append($("<div></div>").addClass("carousel-item active"), $("<div></div>").addClass("carousel-item"), $("<div></div>").addClass("carousel-item"), $("<div></div>").addClass("carousel-item")));
        $(e).find("div.carousel-item:eq(0)").append($("<object></object>").attr({ "data": Url.Badges[0] + "badge/Get%20Vivaldi%20Browser-ef3939?style=for-the-badge&logo=vivaldi&logoColor=white&logoSize=auto&link=https%3A%2F%2Fvivaldi.com%2Fsr%2F", "name": "Download Vivaldi Web Browser Today!" }).addClass("rounded-lg border-0 d-block mx-auto img-fluid").css("margin", "3px 0px"));
        $(e).find("div.carousel-item:eq(1)").append($("<object></object>").attr({ "data": Url.Badges[0] + "badge/Download%20Google%20Chrome-4285f4?style=for-the-badge&logo=googlechrome&logoColor=white&logoSize=auto&link=https%3A%2F%2Fwww.google.com%2Fchrome%2F", "name": "Download Google Chrome" }).addClass("rounded-lg border-0 d-block mx-auto img-fluid").css("margin", "3px 0px"));
        $(e).find("div.carousel-item:eq(2)").append($("<object></object>").attr({ "data": Url.Badges[0] + "badge/Download%20Firefox-ff7139?style=for-the-badge&logo=firefoxbrowser&logoColor=white&logoSize=auto&link=https%3A%2F%2Fwww.firefox.com%2Fsr%2F", "name": "Download Firefox" }).addClass("rounded-lg border-0 d-block mx-auto img-fluid").css("margin", "3px 0px"));
        $(e).find("div.carousel-item:eq(3)").append($("<object></object>").attr({ "data": Url.Badges[0] + "badge/Download%20Opera%20Browser-ff1b2d?style=for-the-badge&logo=opera&logoColor=white&logoSize=auto&link=https%3A%2F%2Fwww.opera.com%2Fdownload", "name": "Download Opera Browser" }).addClass("rounded-lg border-0 d-block mx-auto img-fluid").css("margin", "3px 0px"));
    });
    $("div#microsoft.carousel").each((i, e) => {
        $(e).wrapInner($("<div></div>").addClass("carousel-inner").append($("<div></div>").addClass("carousel-item active"), $("<div></div>").addClass("carousel-item"), $("<div></div>").addClass("carousel-item"), $("<div></div>").addClass("carousel-item")));
        $(e).find("div.carousel-item:eq(0)").wrapInner($("<a></a>").attr({ "href": Url.MicrosoftSupport + "14210/security-essentials-download", "hreflang": "sr-RS", "target": "_blank" }).append($("<img>").attr({ "src": "images/MSE.png", "alt": "Microsoft Security Essentials" }).addClass("border-0 d-block mx-auto my-4 img-fluid")));
        $(e).find("div.carousel-item:eq(1)").wrapInner($("<a></a>").attr({ "href": Url.MicrosoftSupport + "14165/windows-personalize-your-pc", "hreflang": "sr-RS", "target": "_blank" }).append($("<img>").attr({ "src": "images/win_wallpaper.png", "alt": "Windows Personalizovanje računara" }).addClass("border-0 d-block mx-auto my-n3 my-n3 img-fluid")));
        $(e).find("div.carousel-item:eq(2)").append($("<object></object>").attr({ "data": Url.Badges[0] + "badge/Download%20Bing%20Wallpaper-0f6cbd?style=for-the-badge&logoColor=white&logoSize=auto&link=https%3A%2F%2Fwww.bing.com%2Fapps%2Fwallpaper%2Fdownload", "name": "Bing Wallpaper" }).addClass("rounded-lg border-0 d-block mx-auto img-fluid").css("margin", "32px 0px"));
        $(e).find("div.carousel-item:eq(3)").append($("<object></object>").attr({ "data": Url.Badges[0] + "badge/Visual%20Studio%20Code-007acc?style=for-the-badge&link=https%3A%2F%2Fcode.visualstudio.com%2F", "name": "Visual Studio Code" }).addClass("rounded-lg border-0 d-block mx-auto img-fluid").css("margin", "32px 0px"));
    });
    $("div#linux.carousel").each((i, e) => {
        $(e).carousel({
            interval: 2900,
            keyboard: false,
            ride: "carousel",
            touch: false
        }).addClass("slide carousel-fade").wrapInner($("<div></div>").addClass("carousel-inner").append($("<div></div>").addClass("carousel-item active"), $("<div></div>").addClass("carousel-item"), $("<div></div>").addClass("carousel-item"), $("<div></div>").addClass("carousel-item"), $("<div></div>").addClass("carousel-item"), $("<div></div>").addClass("carousel-item"), $("<div></div>").addClass("carousel-item")));
        $(e).find("div.carousel-item:eq(0)").wrapInner($("<a></a>").attr({ "href": "http://ubunt.eu/zesty", "hreflang": "en", "target": "_blank" }).wrapInner($("<img>").attr({ "src": "https://assets.ubuntu.com/v1/61f4fb91-release-widgetv5.jpg", "alt": "Download latest version of Ubuntu" }).addClass("rounded-lg border-0 d-block mx-auto h-auto").css({ "margin": "3px 0px", "max-width": "180px" })));
        $(e).find("div.carousel-item:eq(1)").wrapInner($("<a></a>").attr({ "href": "https://www.linuxliteos.com/download.php", "hreflang": "en", "target": "_blank" }).append($("<img>").attr({ "src": "images/linux_lite_feather_logo.png", "alt": "Download Linux Lite Free Linux Operating System" }).addClass("rounded-lg border-0 d-block mx-auto w-auto").css({ "margin": "3px 0px", "max-height": "180px" })));
        $(e).find("div.carousel-item:eq(2)").wrapInner($("<a></a>").attr({ "href": Url.Linux[0] + "download-links/", "hreflang": "en", "target": "_blank" }).append($("<img>").attr({ src: Url.CDN[2] + "mxlinux?viewbox=auto", alt: "MX Linux - Download Links" }).one("error", function () { this.src = Url.Linux[0] + "/wp-content/uploads/2019/01/MX-Menu-icon-pyramids.svg" }).addClass("border-0 d-block mx-auto h-auto").css({ "margin": "10px 0px", "max-width": "180px" })));
        $(e).find("div.carousel-item:eq(3)").wrapInner($("<a></a>").attr({ "href": "https://linuxmint.com/download.php", "hreflang": "en", "target": "_blank" }).append($("<img>").attr({ src: Url.CDN[2] + "linuxmint?viewbox=auto", alt: "Download Linux Mint" }).one("error", function () { this.src = GitHubUrl + "linuxmint/brand-logo/refs/heads/master/ring.svg" }).addClass("border-0 d-block mx-auto h-auto").css({ "margin": "0px", "max-width": "180px" })));
        $(e).find("div.carousel-item:eq(4)").wrapInner($("<a></a>").attr({ "href": "https://www.opensuse.org/", "hreflang": "en", "target": "_blank" }).append($("<img>").attr({ src: Url.CDN[2] + "opensuse?viewbox=auto", alt: "openSUSE - Linux OS. The makers' choice for sysadmins, developers and desktop users." }).one("error", function () { this.src = GitHubUrl + "openSUSE/artwork/master/logos/official/logo-color.svg"; this.style.margin = "35px 0px"; }).addClass("border-0 d-block mx-auto w-auto").css({ "max-height": "180px" })));
        $(e).find("div.carousel-item:eq(5)").wrapInner($("<a></a>").attr({ "href": Url.Linux[1] + "distrib/", "hreflang": "en", "target": "_blank" }).append($("<img>").attr({ src: Url.CDN[2] + "debian?viewbox=auto", alt: "Download Debian" }).one("error", function () { this.src = Url.Linux[1] + "logos/openlogo-nd-100.png"; this.style.margin = "30px 0px"; }).addClass("rounded-lg border-0 d-block mx-auto w-auto").css({ "max-height": "180px" })));
        //$(e).find("div.carousel-item:eq(2)").wrapInner($("<a></a>").attr({ "href": "https://lxle.net/", "hreflang": "en", "target": "_blank" }).append($("<img>").attr({ "src": "images/smalllxledark.png", "alt": "Revive that old PC!&lt;The LXLE Desktop" }).addClass("border-0 d-block mx-auto h-auto").css({ "margin": "3px 0px", "max-width": "180px" })));
        $(e).find("div.carousel-item:eq(6)").wrapInner($("<a></a>").attr({ "href": "https://www.debian-srbija.iz.rs/", "hreflang": "sr-RS", "target": "_blank" }).append($("<img>").attr({ "src": "images/serbian_debian.png", "alt": "Debian Srbija" }).addClass("border-0 d-block mx-auto h-auto").css({ "margin": "3px 0px", "max-width": "180px" })));
    });
    $("div#internet.carousel").each((i, e) => {
        $(e).carousel({
            interval: 2800,
            keyboard: false,
            ride: "carousel",
            touch: false
        }).addClass("slide carousel-fade").wrapInner($("<div></div>").addClass("carousel-inner").append($("<div></div>").addClass("carousel-item active"), $("<div></div>").addClass("carousel-item"), $("<div></div>").addClass("carousel-item")));
        $(e).find("div.carousel-item:eq(0)").wrapInner($("<a></a>").attr({ "href": "https://internetdefenseleague.org", "hreflang": "en", "target": "_blank" }).wrapInner($("<img>").attr({ "src": "images/IDL_Shield_badge.png", "alt": "Internet Defense League" }).addClass("border-0 d-block mx-auto h-auto").css({ "margin": "3px 0px", "max-width": "180px" })));
        $(e).find("div.carousel-item:eq(1)").wrapInner($("<a></a>").attr({ "href": "https://www.worldipv6launch.org/", "hreflang": "en", "target": "_blank" }).wrapInner($("<img>").attr({ "src": "images/World_IPv6_launch.png", "alt": "World IPv6 Launch" }).addClass("border-0 d-block mx-auto h-auto").css({ "margin": "3px 0px", "max-width": "180px" })));
        $(e).find("div.carousel-item:eq(2)").wrapInner($("<a></a>").attr({ "href": Url.IP2Location[0] + "free/widgets", "hreflang": "en", "target": "_blank" }).wrapInner($("<img>").attr({ "src": Url.IP2Location[1] + "200x200.png", "alt": "IP2Location" }).addClass("rounded-lg border-0 d-block mx-auto h-auto").css({ "margin": "3px 0px", "max-width": "180px" })));
    });
    //$("div.github-widget div").addClass("col p-1");
    $("div.btn-toolbar").attr({ "role": "toolbar", "aria-label": "ToolbarButtonGroup" }).addClass("d-flex justify-content-center flex-row flex-fill");
    $("div.btn-group.btn-group-lg").each(() => {
        $("div.btn-group.btn-group-lg:first").addClass("pr-xl-1 py-1").attr("aria-label", "Komunikacija");
        $("div.btn-group.btn-group-lg:last").addClass("pl-xl-1 py-1 d-none d-md-block").attr("aria-label", "Ostalo");
    }).attr("role", "group");
    $(".bi-skype,.bi-telegram,.bi-envelope,.bi-cone-striped").addClass("h2 align-middle");
    $("i.bi-skype").parent("a").attr(/*"href", "skype:srdjan.baleshevich?chat"*/{ "href": "skype:srdjan.baleshevich?chat", "aria-disabled": "true" }).addClass("disabled");
    $("i.bi-telegram").parent("a").attr({ "href": "https://baleshsrle.t.me", "hreflang": "en", "target": "_blank" });
    $(".btn-vlc").each((i, e) => {
        $(e).hover((e) => $(e).css({ "background-color": "#d87600", "color": "white" }), () => $(e).css({ "background-color": "darkorange", "color": "white" }));
    }).attr({ "href": "radio.pls", "download": "BS_RadioPlaylist" }).css({ "background-color": "darkorange", "color": "white" });
    $("footer").each(() => {
        $("footer > div:eq(0)").addClass("d-flex justify-content-center flex-wrap mx-auto").css("max-width", "292px").append($("<div></div>").addClass("mr-1").wrapInner($("<img>").attr({ "src": Url.Badges[0] + "github/v/release/twbs/bootstrap?filter=v4.*&logo=bootstrap&logoColor=white&label=Bootstrap&labelColor=7952b3&color=7952b3", "alt": "Bootstrap" }).one("error", function () { this.src = Url.Badges[1] + "jsdelivr/v/npm/bootstrap@4?color=7952b3&label=Bootstrap" })), $("<div></div>").wrapInner($("<img>").attr({ "src": Url.Badges[0] + "github/v/release/jquery/jquery?filter=3.*&logo=jquery&logoColor=white&label=jQuery&labelColor=0769ad&color=0769ad", "alt": "jQuery" }).one("error", function () { this.src = Url.Badges[1] + "jsdelivr/v/npm/jquery@3?color=0769ad&label=jQuery" })), $("<div></div>").addClass("mr-1").wrapInner($("<img>").attr({ "src": Url.Badges[0] + "w3c-validation/html?targetUrl=https%3A%2F%2F" + location.host + "%2F&label=W3C%20Validation", "alt": "W3C Validation - HTML" })), $("<div></div>").wrapInner($("<img>").attr({ "src": Url.Badges[0] + "website?url=https%3A%2F%2Fcdn.jsdelivr.net%2F&logo=jsdelivr&logoColor=white&label=jsDelivr%20CDN&labelColor=e84d3d&cacheSeconds=600", "alt": "jsDelivr CDN" })));
        //$("footer > div:eq(0)").addClass("d-flex flex-wrap flex-sm-column mx-md-2").html("<div class='mx-auto'><img src='https://img.shields.io/github/v/release/twbs/bootstrap?filter=v4.*&logo=bootstrap&logoColor=white&label=Bootstrap&labelColor=7952b3&color=7952b3' alt='Bootstrap'></div><div class='mx-auto'><img src='https://img.shields.io/github/v/release/jquery/jquery?filter=3.*&logo=jquery&logoColor=white&label=jQuery&labelColor=0769ad&color=0769ad' alt='jQuery'></div><div class='mx-auto'><img src='https://img.shields.io/website?url=https%3A%2F%2Fcdn.jsdelivr.net%2F&logo=jsdelivr&logoColor=white&label=jsDelivr%20CDN&labelColor=e84d3d&cacheSeconds=600' alt='jsDelivr CDN'></div>");
        $("footer > div:eq(1)").addClass("flex-grow-1 small h6 my-sm-1 my-md-0");
        $("footer p").not(":last").addClass("mb-1");
        $("footer p:eq(0)").text("Friendly Word processing, Spreadsheets and Presentation software.").prepend($("<a></a>").attr({ "href": "https://d.wps.com", "title": "Free Office Suite" }).text("Free WPS Office Suite").addClass("mr-1"));
        $("footer p:eq(1)").html("&copy;&nbsp;" + year + ".&nbsp;<a href='../'>.::Servis računara B@LESHEVICH::.</a> &amp; <a title='DobojCaffe' href='https://dobojcaffe.com/' hreflang='sr-BA'>DobojCaffe</a><!--<br>Ova stranica je kreirana pomoću<a href='https://getbootstrap.com/'><img src='" + Url.Badges[0] + "badge/logo-Bootstrap-7952b3?logo=bootstrap&label=&labelColor=555555&logoColor=white' alt='Bootstrap'></a>,<a href='https://www.jsdelivr.com/'><img src='" + Url.Badges[0] + "badge/logo-jsDelivr-e84d3d?logo=jsdelivr&label=&labelColor=555555&logoColor=white' alt='jsDelivr'></a>, <a href='https://cdnjs.com' class='text-decoration-none'><strong>cdnjs</strong></a> ,<img src='" + Url.Badges[0] + "badge/logo-HTML5-e34f26?logo=html5&label=&labelColor=555555&logoColor=white' alt='HTML5'>i<img src='" + Url.Badges[0] + "badge/logo-CSS3-1572b6?logo=css3&label=&labelColor=555555&logoColor=white' alt='CSS'>kodova i <a href='https://icons.getbootstrap.com' class='text-decoration-none'><strong>Bootstrap ikonica</strong></a>-->.");
        $("footer p:eq(3)").addClass("mb-0").text("Ovaj sajt je zaštićen pomoću zaštitnog zida koji je kreiran pomoću sajta").append($("<img>").attr({ "src": Url.Badges[0] + "badge/IP2Location-084e8f", "alt": "IP2Location" }).addClass("ml-1 align-middle").wrap($("<a></a>").attr({ "href": Url.IP2Location[0], "hreflang": "en", "target": "_blank" })));
        $("footer a").not(":eq(1)").attr("target", "_blank");
        //$("footer img").filter("[alt='Bootstrap'],[alt='jsDelivr'],[alt='HTML5'],img[alt='CSS']").addClass("my-0 mx-1 align-text-top").removeAttr("style");
        //$("footer img").css("margin-left", "1px");
        //$("footer img").addClass("ml-1");
        $("footer > div.wot").addClass("mx-md-2").wrapInner($("<a></a>").attr({ "id": "wot-badge0", "href": Url.WOT[1] + "scorecard/" + location.host + "?wot_badge=0_white", "hreflang": "en", "target": "_blank" }).addClass("wot-badge mx-auto").append($("<div></div>").addClass("wot-logo"), $("<div></div>").addClass("wot-shield"), $("<p></p>").addClass("wot-secured").text("Verified Website"), $("<div></div>").addClass("wot-vertical"), $("<p></p>").addClass("wot-report").text("See Report")));
    }).addClass("d-sm-flex flex-sm-row align-items-center mb-0 py-1 text-center");
});