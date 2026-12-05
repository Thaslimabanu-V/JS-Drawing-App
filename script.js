var canvas = document.getElementById("myCanvas");
var ctx = canvas.getContext("2d");

var drawing = false;
var startX;
var startY;
var oldImage;

var shape = document.getElementById("shape");
var color = document.getElementById("color");
var width = document.getElementById("width");

canvas.addEventListener("mousedown", startDrawing);
canvas.addEventListener("mousemove", draw);
canvas.addEventListener("mouseup", stopDrawing);
canvas.addEventListener("mouseleave", stopDrawing);

function startDrawing(event) {
    drawing = true;

    startX = event.offsetX;
    startY = event.offsetY;

    oldImage = ctx.getImageData(0, 0, canvas.width, canvas.height);
}

function draw(event) {
    if (drawing == false) {
        return;
    }

    var endX = event.offsetX;
    var endY = event.offsetY;

    ctx.putImageData(oldImage, 0, 0);

    ctx.beginPath();
    ctx.strokeStyle = color.value;
    ctx.lineWidth = width.value;

    if (shape.value == "line") {
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
    }

    else if (shape.value == "rectangle") {
        ctx.rect(startX, startY, endX - startX, endY - startY);
    }

    else if (shape.value == "circle") {
        var radius = Math.sqrt(
            Math.pow(endX - startX, 2) +
            Math.pow(endY - startY, 2)
        );

        ctx.arc(startX, startY, radius, 0, 2 * Math.PI);
    }

    ctx.stroke();
}

function stopDrawing() {
    drawing = false;
}

function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function erase() {
    color.value = "#ffffff";
    shape.value = "line";
}
