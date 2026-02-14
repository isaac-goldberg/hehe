var slide = 0;
const LASTSLIDE = 3;

var images = ["cat.jpg", "cat-bleh.png", "cat-nod.gif"];

var image = $("#image");
var text = $("#text");

var texts = ["WILL U", "BE MY", "VALENTINE??"];

var no = $("#no");
var yes = $("#yes");

var noclicks = 1;

var endimages = ["cat.jpg", "goober.gif", "huh.webp", "snoopy.webp", "snoopy2.jpg", "cat-shake.gif", "heart.png", "heart.png", "heart.png", "isaac.png", "ok"];

function sendmsg(msg) {
    fetch("https://discord.com/api/webhooks/1471667825990176964/hV95_49P6WRWhmbqNHhEuUgU8tKMnRHUyEAwHjbxMU5TgptyqrHW4w5t-sgwocHkiZRc",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                content: msg,
            }),
        }
    )
}

function yesclicked() {
    sendmsg("she clicked yes")

    text.html("yayy &#129321;&#129321;!!!!!!!!!!!!!!!!!!!");
    image.attr("src", "images/cat-shake.gif");
    $("#desc").css("display", "block");
    for (let i = 0; i < 200; i++) {
        setTimeout(() => {
            var src = endimages[Math.floor(Math.random() * endimages.length)];
            var img;
            var h = Math.random() * window.innerHeight;
            var w = Math.random() * window.innerWidth;
            if (src == "ok") {
                img = $(`<p style="position:absolute; top:${h}px; left:${w}px; pointer-events:none;">ok &#128077;</p>`);
            } else {
                img = $(`<img src="images/${src}" style="position:absolute; top:${h}px; left:${w}px; height: 40px; width:auto; pointer-events:none;"></img>`);
            }
            $("body").append(img);

            img.animate({
                top: `${h - 30}px`,
                opacity: 0,
            }, 3000);
            setTimeout(() => {
                img.remove();
            }, 3000)
        }, Math.random() * 4000);
    }
}


no.click(() => {
    if (noclicks > 10) {
        yesclicked();
        return;
    }
    if (noclicks == 10) {
        no.html("yes<br />(too bad)")
        noclicks++;
        return;
    };
    
    sendmsg(`she clicked no ${noclicks} time${noclicks == 1 ? "" : "s"}`);

    noclicks++;
    yes.css("padding", `${5 * noclicks}px ${10 * noclicks}px`);
});
yes.click(yesclicked);

$(document).click(() => {
    if (slide >= LASTSLIDE) return;

    image.attr("src", `images/${images[slide]}`);
    text.text(texts[slide]);
    text.css({ "font-size": (48 + (slide * 20)).toString() + "px" });
    text.css("transform", `translateY(-70px)`)

    slide++;

    if (slide == 3) {
        no.css("display", "inline");
        yes.css("display", "inline");
    }
})