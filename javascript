<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Javascript DOM</title>
    <p id="demo"></p>
    
</head>
<body>
    <h1 id="demo">WELCOME to codingal</h1>

    <p>Click the button to change the text color of the heading above.</p> 
    <h2>Javascript</h2>
    <p>this is a paragraph</p>
    <script>
   var text = document.getElementById("demo").innerHTML;
   alert("the first heading is: " + text)


    </script>
    <h1> Validation using JS</h1>
    <hr>
    <div class="box">
        <form id="loginForm">
            <div class="row">
                <lable>Email:</lable>
                <input type="text" id="email" name="email" placeholder="laibaashfaq678@gmail.com">
            </div>
            <div class="row">
                <lable>Password:</lable>
                <input type="text" id="password" name="password" placeholder="Enter your password">
            </div>
            <button type="submit">Login</button>
    </div>
    </form>
</body>
</html>
