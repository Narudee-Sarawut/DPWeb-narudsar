$(document).ready(function () {
    const $ftList = $("#ft_list");

    function saveCookies() {
        const items = [];
        $ftList.children("div").each(function () {
            items.push($(this).text());
        });
        const jsonStr = encodeURIComponent(JSON.stringify(items));
        document.cookie = "todos=" + jsonStr + "; path=/; max-age=31536000";
    }

    function createTodoElement(text) {
        return $("<div></div>")
            .text(text)
            .on("click", function () {
                if (confirm("Do you want to remove this to-do item?")) {
                    $(this).remove();
                    saveCookies();
                }
            });
    }

    function loadCookies() {
        const cookies = document.cookie.split("; ");
        for (let i = 0; i < cookies.length; i++) {
            const parts = cookies[i].split("=");
            if (parts[0] === "todos" && parts[1]) {
                try {
                    const items = JSON.parse(decodeURIComponent(parts[1]));
                    $.each(items, function (_, text) {
                        $ftList.append(createTodoElement(text));
                    });
                } catch (e) {
                    console.error("Failed to parse cookies", e);
                }
                break;
            }
        }
    }

    $("#new-btn").on("click", function () {
        const task = prompt("Enter a new TO DO:");
        if (task !== null && task.trim() !== "") {
            $ftList.prepend(createTodoElement(task.trim()));
            saveCookies();
        }
    });

    loadCookies();
});
