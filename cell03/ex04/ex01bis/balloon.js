$(document).ready(function () {
    const $balloon = $("#balloon");
    const colors = ["red", "green", "blue"];
    let colorIndex = 0;
    let size = 200;

    function updateBalloon() {
        $balloon.css({
            width: size + "px",
            height: size + "px",
            "background-color": colors[colorIndex]
        });
    }

    $balloon.on("click", function () {
        size += 10;
        if (size > 420) {
            size = 200;
        }
        colorIndex = (colorIndex + 1) % colors.length;
        updateBalloon();
    });

    $balloon.on("mouseleave", function () {
        size -= 5;
        if (size < 200) {
            size = 200;
        }
        colorIndex = (colorIndex - 1 + colors.length) % colors.length;
        updateBalloon();
    });
});
