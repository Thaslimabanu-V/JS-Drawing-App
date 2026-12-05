# Ex07 Smiley Drawing using HTML5 Canvas
## Date:05.12.26
## AIM:
To design a web application to draw a smiley face using HTML5 Canvas and JavaScript.
## DESIGN STEPS:
### Step 1:
Create an HTML5 web page with a Canvas element for drawing the smiley face.

### Step 2:
Set the width and height of the Canvas and define its drawing area.

### Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

### Step 4:
Use different colors and drawing methods to create the face, eyes, nose and smiling mouth.

### Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

### Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

## PROGRAM
```
<!DOCTYPE html>
<html>
<head>
    <title>Drawing Application</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <h2>My Drawing Application</h2>

    <div class="tools">
        <label>Shape:</label>
        <select id="shape">
            <option value="line">Line</option>
            <option value="circle">Circle</option>
            <option value="rectangle">Rectangle</option>
        </select>

        <label>Color:</label>
        <input type="color" id="color" value="#000000">

        <label>Line Width:</label>
        <input type="number" id="width" value="2" min="1" max="20">

        <button onclick="erase()">Erase</button>
        <button onclick="clearCanvas()">Clear Canvas</button>
    </div>

    <br>

    <canvas id="myCanvas" width="700" height="400"></canvas>

    <p>Designed by THASLIMA BANU</p>

    <script src="script.js"></script>
</body>
</html>

```



## OUTPUT

![alt text](image.png)

## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.
