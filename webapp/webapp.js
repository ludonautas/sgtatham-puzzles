/*
 * webapp.js: touch input and menu behaviour for the touchscreen web
 * page. Must be loaded after the puzzle's own Javascript, because it
 * uses the globals declared in emccpre.js.
 */

(function() {
    // Button number that mousedown() in emcc.c treats as a touch.
    var TOUCH_BUTTON = 3;

    var canvas = document.getElementById("puzzlecanvas");
    var menu = document.getElementById("menu");

    function on_touch(eventname, handler) {
        canvas.addEventListener(eventname, function(event) {
            if (event.pointerType == "mouse" || !event.isPrimary)
                return;
            handler(canvas_mouse_coords(event, canvas));
            // Stop the browser from also sending emulated mouse events.
            event.preventDefault();
        });
    }

    on_touch("pointerdown", function(xy) {
        Module._mousedown(xy.x, xy.y, TOUCH_BUTTON);
    });
    on_touch("pointermove", function(xy) {
        Module._mousemove(xy.x, xy.y, 1);
    });
    on_touch("pointerup", function(xy) {
        Module._mouseup(xy.x, xy.y, 0);
    });
    on_touch("pointercancel", function() {
        // Releasing outside the grid abandons the move.
        Module._mouseup(-1, -1, 0);
    });

    menu.querySelector("form").addEventListener("click", function(event) {
        if (event.target.closest("button, label"))
            menu.open = false;
    });
})();
