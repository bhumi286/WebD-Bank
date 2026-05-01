const labData = {
  html: [
    {
      id: "html-1",
      title: "Demonstrate all the text formatting tags in a single HTML page.",
      question: "Demonstrate all the text formatting tags in a single HTML page.",
      code: `<!DOCTYPE html>
<html>
<head>
<title>Text Formatting</title>
</head>
<body>
  <h1>Text Formatting Tags</h1>
  <p><b>Bold Text</b></p>
  <p><strong>Strong Text</strong></p>
  <p><i>Italic Text</i></p>
  <p><em>Emphasized Text</em></p>
  <p><mark>Marked Text</mark></p>
  <p><small>Small Text</small></p>
  <p><del>Deleted Text</del></p>
  <p><ins>Inserted Text</ins></p>
  <p>Subscript: H<sub>2</sub>O</p>
  <p>Superscript: X<sup>2</sup></p>
</body>
</html>`,
      runnable: true
    },
    {
      id: "html-2",
      title: "Write a HTML code to draw a star pattern.",
      question: "Write a HTML code to draw the following Figure:\\n*\\n* * *\\n* * * * *\\n* * * * * * *",
      code: `<!DOCTYPE html>
<html>
<head>
<title>Star Pattern</title>
</head>
<body style="font-family: monospace; text-align: center; margin-top: 50px; font-size: 24px;">
  *<br>
  * * *<br>
  * * * * *<br>
  * * * * * * *<br>
</body>
</html>`,
      runnable: true
    },
    {
      id: "html-3",
      title: "Create a web page to print a table.",
      question: "Create a web page to print the following table: (Example Table)",
      code: `<!DOCTYPE html>
<html>
<head>
<style>
  table, th, td {
    border: 1px solid black;
    border-collapse: collapse;
    padding: 8px;
    text-align: center;
  }
</style>
</head>
<body>
  <h2>Student Data</h2>
  <table>
    <tr>
      <th>ID</th>
      <th>Name</th>
      <th>Grade</th>
    </tr>
    <tr>
      <td>1</td>
      <td>Alice</td>
      <td>A</td>
    </tr>
    <tr>
      <td>2</td>
      <td>Bob</td>
      <td>B</td>
    </tr>
  </table>
</body>
</html>`,
      runnable: true
    },
    {
      id: "html-4",
      title: "Align images with hyperlinks using table tags.",
      question: "Using table related tags align the images with hyperlinks.",
      code: `<!DOCTYPE html>
<html>
<body>
  <table>
    <tr>
      <td><a href="https://google.com"><img src="https://via.placeholder.com/100?text=Google" alt="Google"></a></td>
      <td><a href="https://bing.com"><img src="https://via.placeholder.com/100?text=Bing" alt="Bing"></a></td>
    </tr>
  </table>
</body>
</html>`,
      runnable: true
    },
    {
      id: "html-5",
      title: "Image Map with hotspots.",
      question: "Create a web page with the following using HTML: I. To embed an image map in a web page II. To fix the hotspots III. Show all the related information when the hotspots are clicked.",
      code: `<!DOCTYPE html>
<html>
<body>
  <h2>Image Map</h2>
  <img src="https://via.placeholder.com/400x200?text=Click+Left+or+Right" usemap="#workmap" alt="Workplace">
  <map name="workmap">
    <area shape="rect" coords="0,0,200,200" alt="Left" href="javascript:alert('You clicked the left side!');">
    <area shape="rect" coords="201,0,400,200" alt="Right" href="javascript:alert('You clicked the right side!');">
  </map>
</body>
</html>`,
      runnable: true
    },
    {
      id: "html-6",
      title: "Write a HTML code for the following snapshot.",
      question: "Write a HTML code for the following snapshot.",
      code: `<!DOCTYPE html>
<html>
<body>
  <h2>Sample Form Snapshot</h2>
  <form>
    <label>Username:</label><br>
    <input type="text" name="username"><br><br>
    <label>Password:</label><br>
    <input type="password" name="pwd"><br><br>
    <input type="submit" value="Login">
  </form>
</body>
</html>`,
      runnable: true
    },
    {
      id: "html-7",
      title: "Customer profile form for a hotel.",
      question: "Create a web page of customer profile for data entry of customer’s in a Hotel...",
      code: `<!DOCTYPE html>
<html>
<body>
  <h2>Hotel Customer Profile</h2>
  <form onsubmit="event.preventDefault(); alert('Form Submitted!');">
    <label>Name:</label> <input type="text" required><br><br>
    <label>Address:</label> <textarea required></textarea><br><br>
    <label>Age:</label> <input type="number" required><br><br>
    <label>Gender:</label> 
    <input type="radio" name="gender" value="Male"> Male 
    <input type="radio" name="gender" value="Female"> Female<br><br>
    <label>Room Type:</label>
    <select>
      <option>A/C</option>
      <option>Non-A/C</option>
      <option>Deluxe</option>
    </select><br><br>
    <label>Payment Type:</label>
    <select>
      <option>Cash</option>
      <option>Credit/Debit Card</option>
      <option>Coupons</option>
    </select><br><br>
    <button type="submit">Submit</button>
  </form>
</body>
</html>`,
      runnable: true
    },
    {
      id: "html-8",
      title: "Demonstrate HTML5 Tags (Video, Audio, etc).",
      question: "Demonstrate the use of following HTML5 Tags: Video, Audio, Header, Footer, Nav, Embed, Datalist, Bdi, Article, Output",
      code: `<!DOCTYPE html>
<html>
<body>
  <header style="background:#eee; padding:10px;">
    <h2>This is a Header</h2>
    <nav><a href="#">Home</a> | <a href="#">About</a></nav>
  </header>
  <article style="padding:10px;">
    <h3>This is an Article</h3>
    <p>Video Example:</p>
    <video width="200" controls><source src="#" type="video/mp4"></video>
    <p>Audio Example:</p>
    <audio controls><source src="#" type="audio/mpeg"></audio>
    <p>Datalist Example:</p>
    <input list="browsers">
    <datalist id="browsers">
      <option value="Edge">
      <option value="Firefox">
      <option value="Chrome">
    </datalist>
    <p>BDI Example: <bdi>User إيان</bdi>: 90 points</p>
    <p>Output Example: <output>100</output></p>
  </article>
  <footer style="background:#eee; padding:10px;">
    This is a Footer
  </footer>
</body>
</html>`,
      runnable: true
    },
    {
      id: "html-9",
      title: "Design an HTML page to create a list.",
      question: "Design an HTML page to create the following list.",
      code: `<!DOCTYPE html>
<html>
<body>
  <h2>Web Technologies</h2>
  <ul>
    <li>HTML</li>
    <li>CSS
      <ol>
        <li>Animations</li>
        <li>Transitions</li>
      </ol>
    </li>
    <li>JavaScript</li>
  </ul>
</body>
</html>`,
      runnable: true
    }
  ],
  css: [
    {
      id: "css-1",
      title: "Hyperlink styling (pink, blue, green, no underline).",
      question: "Create a web page to show all hyperlinks with following specification: Default color is pink. Active color is blue. Visited color is Green. Hyperlink should be without underline.",
      code: `<!DOCTYPE html>
<html>
<head>
<style>
  a:link { color: pink; text-decoration: none; }
  a:visited { color: green; text-decoration: none; }
  a:hover { color: orange; text-decoration: underline; }
  a:active { color: blue; text-decoration: none; }
</style>
</head>
<body>
  <h2>Hyperlink Styling</h2>
  <a href="https://example.com" target="_blank">Click me! (I will be green if visited)</a><br><br>
  <a href="https://this-is-a-random-unvisited-link.com" target="_blank">Unvisited Link (Pink)</a>
</body>
</html>`,
      runnable: true
    },
    {
      id: "css-2",
      title: "Box Shadow and Text Shadow using CSS3.",
      question: "Create Box Shadow and text Shadow using CSS3.",
      code: `<!DOCTYPE html>
<html>
<head>
<style>
  .box {
    width: 200px;
    height: 100px;
    background-color: #f1f1f1;
    box-shadow: 10px 10px 5px grey;
    margin: 50px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .text {
    font-size: 30px;
    text-shadow: 2px 2px 4px #000000;
    color: white;
  }
</style>
</head>
<body>
  <div class="box">
    <p class="text">Shadow Text</p>
  </div>
</body>
</html>`,
      runnable: true
    },
    {
      id: "css-3",
      title: "Rounded Corners using CSS3.",
      question: "Create Rounded Corners using css3.",
      code: `<!DOCTYPE html>
<html>
<head>
<style>
  .rounded {
    background: #73AD21;
    padding: 20px;
    width: 200px;
    height: 150px;
    border-radius: 25px;
    color: white;
    text-align: center;
    line-height: 150px;
    margin: 20px;
  }
</style>
</head>
<body>
  <div class="rounded">Rounded Corners</div>
</body>
</html>`,
      runnable: true
    },
    {
      id: "css-4",
      title: "Newspaper layout effects (multiple columns).",
      question: "Create a web page to show newspaper layout effects on contents given in webpage (i.e. in multiple columns).",
      code: `<!DOCTYPE html>
<html>
<head>
<style>
  .newspaper {
    column-count: 3;
    column-gap: 40px;
    column-rule: 1px solid lightblue;
    padding: 20px;
  }
</style>
</head>
<body>
  <h2>Newspaper Columns</h2>
  <div class="newspaper">
    Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat. Duis autem vel eum iriure dolor in hendrerit in vulputate velit esse molestie consequat, vel illum dolore eu feugiat nulla facilisis at vero eros et accumsan et iusto odio dignissim qui blandit praesent luptatum zzril delenit augue duis dolore te feugait nulla facilisi. Nam liber tempor cum soluta nobis eleifend option congue nihil imperdiet doming id quod mazim placerat facer possim assum.
  </div>
</body>
</html>`,
      runnable: true
    },
    {
      id: "css-5",
      title: "CSS Transition Effects.",
      question: "Create a web page to show transition effect in such a way so that elements gradually change from one style to another style.",
      code: `<!DOCTYPE html>
<html>
<head>
<style>
  .box {
    width: 100px;
    height: 100px;
    background: red;
    transition: width 2s, background 2s, transform 2s;
  }
  .box:hover {
    width: 300px;
    background: blue;
    transform: rotate(180deg);
  }
</style>
</head>
<body>
  <h2>Hover over the box!</h2>
  <div class="box"></div>
</body>
</html>`,
      runnable: true
    },
    {
      id: "css-6",
      title: "Fixed background image.",
      question: "Create a web page to show fixed background image (this image will not scroll with the rest of the page).",
      code: `<!DOCTYPE html>
<html>
<head>
<style>
  body {
    background-image: url('https://via.placeholder.com/800x600');
    background-attachment: fixed;
    background-size: cover;
  }
  .content { height: 2000px; padding: 20px; background: rgba(255,255,255,0.8); margin: 50px; }
</style>
</head>
<body>
  <div class="content">
    <h2>Scroll down!</h2>
    <p>The background image remains fixed.</p>
  </div>
</body>
</html>`,
      runnable: true
    },
    {
      id: "css-7",
      title: "Background image positioning and repetition.",
      question: "Create a web page to position a background image and repeat the image horizontally or vertically.",
      code: `<!DOCTYPE html>
<html>
<head>
<style>
  body {
    background-image: url('https://via.placeholder.com/50x50');
    background-repeat: repeat-x; /* Repeats horizontally */
    background-position: top;
  }
</style>
</head>
<body>
  <h2>Horizontal Repeat Background</h2>
</body>
</html>`,
      runnable: true
    },
    {
      id: "css-8",
      title: "Demonstrate CSS position properties.",
      question: "Create an HTML page to demonstrate all types of CSS position properties (static, relative, absolute, fixed, and sticky).",
      code: `<!DOCTYPE html>
<html>
<head>
<style>
  div.static { position: static; border: 3px solid #73AD21; }
  div.relative { position: relative; left: 30px; border: 3px solid #73AD21; }
  div.absolute { position: absolute; top: 150px; right: 0; border: 3px solid #73AD21; }
  div.fixed { position: fixed; bottom: 0; right: 0; border: 3px solid #73AD21; background: yellow;}
  div.sticky { position: sticky; top: 0; background-color: green; border: 2px solid #4CAF50;}
</style>
</head>
<body style="height: 1500px;">
  <div class="sticky">I am sticky!</div>
  <div class="static">Static positioned element</div>
  <div class="relative">Relative positioned element</div>
  <div class="absolute">Absolute positioned element</div>
  <div class="fixed">Fixed positioned element</div>
</body>
</html>`,
      runnable: true
    },
    {
      id: "css-9",
      title: "Design a webpage combining various CSS properties.",
      question: "Design a web page using CSS which includes: font styles, background image for page/elements, background-repeat, link styles (a:link, a:active, a:hover, a:visited), customized cursors, layers.",
      code: `<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: 'Courier New', monospace; background-image: url('https://via.placeholder.com/10'); background-repeat: repeat; }
  .box { background: white; padding: 20px; z-index: 1; position: absolute; top: 50px; left: 50px; border: 1px solid black; }
  .box2 { background: lightblue; padding: 20px; z-index: 2; position: absolute; top: 70px; left: 70px; border: 1px solid black; }
  a:link { color: red; cursor: crosshair; }
  a:visited { color: green; cursor: help; }
  a:hover { color: hotpink; cursor: pointer; }
  a:active { color: blue; cursor: wait; }
</style>
</head>
<body>
  <div class="box">Layer 1 (Z-index 1) <br> <a href="#">Test Link</a></div>
  <div class="box2">Layer 2 (Z-index 2)</div>
</body>
</html>`,
      runnable: true
    }
  ],
  js: [
    {
      id: "js-1",
      title: "Validate Credit Card.",
      question: "Design a web page to validate credit card numbers (MasterCard: prefix 51-55, length 16. Visa: prefix 4, length 13 or 16. Amex: prefix 34 or 37, length 15).",
      code: `<!DOCTYPE html>
<html>
<body>
  <input type="text" id="cc" placeholder="Enter CC Number">
  <button onclick="validate()">Validate</button>
  <p id="res"></p>
  <script>
    function validate() {
      const cc = document.getElementById('cc').value.replace(/\\s/g, '');
      let msg = 'Invalid Card';
      if (/^4[0-9]{12}(?:[0-9]{3})?$/.test(cc)) msg = 'Valid Visa';
      else if (/^5[1-5][0-9]{14}$/.test(cc)) msg = 'Valid MasterCard';
      else if (/^3[47][0-9]{13}$/.test(cc)) msg = 'Valid American Express';
      document.getElementById('res').innerText = msg;
    }
  </script>
</body>
</html>`,
      runnable: true
    },
    {
      id: "js-2",
      title: "Validate Name, Email, Password.",
      question: "Design a web page to validate the following according to the standard conditions: a. Name b. E-Mail-id and c. Password.",
      code: `<!DOCTYPE html>
<html>
<body>
  <form onsubmit="return validateForm()">
    <input type="text" id="name" placeholder="Name"><br>
    <input type="email" id="email" placeholder="Email"><br>
    <input type="password" id="pass" placeholder="Password (min 6 chars)"><br>
    <button type="submit">Submit</button>
  </form>
  <script>
    function validateForm() {
      if(document.getElementById('name').value.trim() === '') { alert('Name required'); return false; }
      if(document.getElementById('pass').value.length < 6) { alert('Password must be 6+ chars'); return false; }
      alert('Valid!');
      return false; // Prevent submission for demo
    }
  </script>
</body>
</html>`,
      runnable: true
    },
    {
      id: "js-3",
      title: "Country and Capital Matching.",
      question: "Store some country names and their capitals. Ask the user to select a country and its capital from two lists...",
      code: `<!DOCTYPE html>
<html>
<body>
  Country: 
  <select id="country"><option value="India">India</option><option value="USA">USA</option></select>
  Capital: 
  <select id="capital"><option value="Washington DC">Washington DC</option><option value="New Delhi">New Delhi</option></select>
  <button onclick="check()">Check</button>
  <p id="msg"></p>
  <script>
    const data = { 'India': 'New Delhi', 'USA': 'Washington DC' };
    function check() {
      const country = document.getElementById('country').value;
      const capital = document.getElementById('capital').value;
      if(data[country] === capital) {
        document.getElementById('msg').innerText = 'Correct answer!';
      } else {
        document.getElementById('msg').innerText = 'Error! The capital of ' + country + ' is ' + data[country];
      }
    }
  </script>
</body>
</html>`,
      runnable: true
    },
    {
      id: "js-4",
      title: "Simple Calculator.",
      question: "Design the simple Calculator.",
      code: `<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: sans-serif; display: flex; justify-content: center; margin-top: 50px; }
  .calculator { border: 1px solid #ccc; padding: 20px; border-radius: 10px; background: #f9f9f9; }
  input { width: 100%; margin-bottom: 10px; padding: 10px; font-size: 18px; box-sizing: border-box;}
  button { width: 23%; padding: 10px; font-size: 18px; cursor: pointer; }
</style>
</head>
<body>
  <div class="calculator">
    <input type="text" id="display" readonly>
    <br>
    <button onclick="append('7')">7</button> <button onclick="append('8')">8</button> <button onclick="append('9')">9</button> <button onclick="append('/')">/</button><br>
    <button onclick="append('4')">4</button> <button onclick="append('5')">5</button> <button onclick="append('6')">6</button> <button onclick="append('*')">*</button><br>
    <button onclick="append('1')">1</button> <button onclick="append('2')">2</button> <button onclick="append('3')">3</button> <button onclick="append('-')">-</button><br>
    <button onclick="append('0')">0</button> <button onclick="clearDisplay()">C</button> <button onclick="calculate()">=</button> <button onclick="append('+')">+</button>
  </div>
  <script>
    function append(val) { document.getElementById('display').value += val; }
    function clearDisplay() { document.getElementById('display').value = ''; }
    function calculate() { 
      try { document.getElementById('display').value = eval(document.getElementById('display').value); } 
      catch { document.getElementById('display').value = 'Error'; } 
    }
  </script>
</body>
</html>`,
      runnable: true
    },
    {
      id: "js-5",
      title: "Self-modifying page after every minute.",
      question: "Design a web page that is self-modifying itself after every minute.",
      code: `<!DOCTYPE html>
<html>
<body id="b">
  <h2>Self-Modifying Page (Demo 5 seconds)</h2>
  <script>
    setInterval(() => {
      document.getElementById('b').style.backgroundColor = '#' + Math.floor(Math.random()*16777215).toString(16);
      document.body.innerHTML += '<p>Modified at ' + new Date().toLocaleTimeString() + '</p>';
    }, 5000); // Changed to 5 seconds for faster demonstration
  </script>
</body>
</html>`,
      runnable: true
    },
    {
      id: "js-6",
      title: "Running Clock.",
      question: "Design a web page that implements a running clock.",
      code: `<!DOCTYPE html>
<html>
<head>
<style>
  body { display: flex; justify-content: center; align-items: center; height: 100vh; background: #222; color: #0f0; font-family: monospace; font-size: 48px; margin: 0; }
</style>
</head>
<body>
  <div id="clock"></div>
  <script>
    function updateClock() {
      const now = new Date();
      document.getElementById('clock').innerText = now.toLocaleTimeString();
    }
    setInterval(updateClock, 1000);
    updateClock();
  </script>
</body>
</html>`,
      runnable: true
    },
    {
      id: "js-7",
      title: "Find Day of the Week from Birthdate.",
      question: "Write a code for a web application that accepts the user's birthdate in a text box and displays the day of the week in a message box at the click of a button.",
      code: `<!DOCTYPE html>
<html>
<body>
  <h2>Find Day of the Week</h2>
  <input type="date" id="bdate">
  <button onclick="showDay()">Get Day</button>
  <script>
    function showDay() {
      const bdate = document.getElementById('bdate').value;
      if (!bdate) return alert('Please select a date.');
      const date = new Date(bdate);
      const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      alert('You were born on a: ' + days[date.getDay()]);
    }
  </script>
</body>
</html>`,
      runnable: true
    },
    {
      id: "js-8",
      title: "Extract Telephone Number Area Code.",
      question: "Write a script that inputs a telephone number as a string in the form (555) 555-555... The script should use the string's method split to extract the area code as a token and the last four digits of the phone numbers as a token.",
      code: `<!DOCTYPE html>
<html>
<body>
  <input type="text" id="phone" placeholder="(555) 555-5555">
  <button onclick="extract()">Extract</button>
  <p>Area Code: <input type="text" id="area" readonly></p>
  <p>Phone Number: <input type="text" id="num" readonly></p>
  <script>
    function extract() {
      const p = document.getElementById('phone').value;
      const parts = p.split(' ');
      document.getElementById('area').value = parts[0].replace(/\\(|\\)/g, '');
      document.getElementById('num').value = parts[1].replace('-', '');
    }
  </script>
</body>
</html>`,
      runnable: true
    },
    {
      id: "js-9",
      title: "String & Number Functions (Left-most vowel, Reverse number).",
      question: "Develop an HTML file that includes a JS script using functions for: a. The position in the string of the left-most vowel. b. The number with its digits in the reverse order.",
      code: `<!DOCTYPE html>
<html>
<body>
  <h3>Left-most Vowel</h3>
  <input type="text" id="strInput" placeholder="Enter string">
  <button onclick="findVowel()">Find</button>
  <p id="vowelOut"></p>

  <h3>Reverse Number</h3>
  <input type="number" id="numInput" placeholder="Enter number">
  <button onclick="reverseNum()">Reverse</button>
  <p id="numOut"></p>

  <script>
    function findVowel() {
      const str = document.getElementById('strInput').value;
      const match = str.match(/[aeiou]/i);
      if(match) {
        document.getElementById('vowelOut').innerText = 'Left-most vowel is at index ' + match.index + ' (' + match[0] + ')';
      } else {
        document.getElementById('vowelOut').innerText = 'No vowel found.';
      }
    }
    function reverseNum() {
      const num = document.getElementById('numInput').value;
      const reversed = num.toString().split('').reverse().join('');
      document.getElementById('numOut').innerText = 'Reversed: ' + reversed;
    }
  </script>
</body>
</html>`,
      runnable: true
    },
    {
      id: "js-10",
      title: "Case Conversion Function.",
      question: "Write a JavaScript function that takes a string that has lower and upper case letters as a parameter and converts upper case letters to lower case and lower case letters to upper case.",
      code: `<!DOCTYPE html>
<html>
<body>
  <input type="text" id="str" placeholder="Enter text">
  <button onclick="convert()">Convert Case</button>
  <p id="res"></p>
  <script>
    function convert() {
      const str = document.getElementById('str').value;
      const res = str.split('').map(c => 
        c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase()
      ).join('');
      document.getElementById('res').innerText = res;
    }
  </script>
</body>
</html>`,
      runnable: true
    },
    {
      id: "js-11",
      title: "Car Survey Report.",
      question: "Design a web page to perform a survey on four different models of Maruti owned by people living in four metro cities. Display tabulated report.",
      code: `<!DOCTYPE html>
<html>
<body>
  <h2>Car Survey Matrix (Simulated Data)</h2>
  <table border="1">
    <tr><th>City</th><th>Maruti-K10</th><th>Zen-Astelo</th><th>Wagnor</th><th>Maruti-SX4</th></tr>
    <tr><td>Delhi</td><td id="d-1"></td><td id="d-2"></td><td id="d-3"></td><td id="d-4"></td></tr>
    <tr><td>Mumbai</td><td id="m-1"></td><td id="m-2"></td><td id="m-3"></td><td id="m-4"></td></tr>
  </table>
  <script>
    document.querySelectorAll('td[id]').forEach(td => td.innerText = Math.floor(Math.random() * 100));
  </script>
</body>
</html>`,
      runnable: true
    }
  ],
  php: [
    {
      id: "php-1",
      title: "Maintain a session using PHP.",
      question: "Create a web page to maintain a session using PHP.",
      code: `<?php
session_start();
if(isset($_SESSION['views'])) {
    $_SESSION['views'] = $_SESSION['views'] + 1;
} else {
    $_SESSION['views'] = 1;
}
?>
<html>
<body>
  <h2>Session Example</h2>
  <p>Page Views: <?php echo $_SESSION['views']; ?></p>
</body>
</html>`,
      runnable: false
    },
    {
      id: "php-2",
      title: "Write & retrieve cookies in PHP.",
      question: "Create a program to write & retrieve cookies.",
      code: `<?php
$cookie_name = "user";
$cookie_value = "John Doe";
setcookie($cookie_name, $cookie_value, time() + (86400 * 30), "/"); // 86400 = 1 day
?>
<html>
<body>
<?php
if(!isset($_COOKIE[$cookie_name])) {
  echo "Cookie named '" . $cookie_name . "' is not set!";
} else {
  echo "Cookie '" . $cookie_name . "' is set!<br>";
  echo "Value is: " . $_COOKIE[$cookie_name];
}
?>
</body>
</html>`,
      runnable: false
    },
    {
      id: "php-3",
      title: "Store page views count in SESSION.",
      question: "Write a PHP program to store page views count in SESSION, to increment the count on each refresh, and to show the count on web page.",
      code: `<?php
session_start();
$_SESSION['count'] = isset($_SESSION['count']) ? $_SESSION['count'] + 1 : 1;
?>
<!DOCTYPE html>
<html>
<body>
  <h3>Refresh the page to increase count!</h3>
  <p>You have viewed this page <?php echo $_SESSION['count']; ?> times.</p>
</body>
</html>`,
      runnable: false
    },
    {
      id: "php-4",
      title: "Last visited Date/Time using COOKIE.",
      question: "Write a PHP program to store current date-time in a COOKIE and display the 'Last visited on date-time' on the web page upon reopening.",
      code: `<?php
$date_time = date("Y-m-d H:i:s");
if(isset($_COOKIE['last_visit'])) {
  $visit_msg = "Last visited on: " . $_COOKIE['last_visit'];
} else {
  $visit_msg = "This is your first visit!";
}
setcookie("last_visit", $date_time, time() + 3600*24*30);
?>
<!DOCTYPE html>
<html>
<body>
  <h3><?php echo $visit_msg; ?></h3>
</body>
</html>`,
      runnable: false
    },
    {
      id: "php-5",
      title: "MySQL Book Information.",
      question: "Using PHP and MySQL, develop a program to accept book information viz. Accession number, title, authors, edition and publisher from a web page and store the information in a database...",
      code: `<?php
// Example simulation of DB Insertion and Retrieval
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $title = $_POST['title'];
    // $conn = new mysqli($servername, $username, $password, $dbname);
    // $sql = "INSERT INTO Books (title) VALUES ('$title')";
    // $conn->query($sql);
    echo "Book '$title' saved successfully!";
}
?>
<form method="POST">
  Book Title: <input type="text" name="title"><br>
  <input type="submit" value="Save Book">
</form>`,
      runnable: false
    },
    {
      id: "php-6",
      title: "Login Form validation matching existing records.",
      question: "Create a login form with fields for User ID and Password. Upon form submission, validate the entered credentials...",
      code: `<?php
$users = ["admin" => "1234", "user1" => "pass"]; // Simulated Database

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $userid = $_POST['userid'];
    $password = $_POST['password'];

    if (isset($users[$userid]) && $users[$userid] == $password) {
        echo "<h2>Welcome, " . htmlspecialchars($userid) . "!</h2>";
        exit();
    } else {
        $error = "Invalid UserID or Password.";
    }
}
?>
<html>
<body>
  <h2>Login</h2>
  <?php if(isset($error)) echo "<p style='color:red'>$error</p>"; ?>
  <form method="POST">
    UserID: <input type="text" name="userid" required><br><br>
    Password: <input type="password" name="password" required><br><br>
    <button type="submit">Login</button>
  </form>
</body>
</html>`,
      runnable: false
    },
    {
      id: "php-7",
      title: "Display records from PERS table.",
      question: "Create a PHP page that displays all records from the PERS table where the Department Number matches one of the values listed on the web interface.",
      code: `<?php
// Simulation of displaying records based on dept number
$dno = $_GET['dno'] ?? '';
if($dno == '10') {
   echo "Employee: John Doe (Dept 10)<br>";
}
?>
<form>
  Dept Number: 
  <select name="dno">
    <option value="10">10</option>
    <option value="20">20</option>
  </select>
  <button type="submit">Search</button>
</form>`,
      runnable: false
    }
  ],
  react: [
    {
      id: "react-1",
      title: "Functional component that accepts props.",
      question: "Create a functional component that accepts props and displays a personalized message.",
      code: `import React from 'react';

const Greeting = (props) => {
  return (
    <div>
      <h2>Hello, {props.name}!</h2>
      <p>Welcome to React Lab.</p>
    </div>
  );
}

export default function App() {
  return <Greeting name="Student" />;
}`,
      runnable: false
    },
    {
      id: "react-2",
      title: "Class component counter with increase/decrease.",
      question: "Create a class component that maintains a counter and provides buttons to increase and decrease the counter.",
      code: `import React, { Component } from 'react';

class Counter extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  increment = () => this.setState({ count: this.state.count + 1 });
  decrement = () => this.setState({ count: this.state.count - 1 });

  render() {
    return (
      <div>
        <h2>Count: {this.state.count}</h2>
        <button onClick={this.increment}>Increase</button>
        <button onClick={this.decrement}>Decrease</button>
      </div>
    );
  }
}

export default Counter;`,
      runnable: false
    },
    {
      id: "react-3",
      title: "Functional component counter with hooks.",
      question: "Create a functional component that maintains a counter and provides buttons to increase, decrease and reset the counter.",
      code: `import React, { useState } from 'react';

const FunctionalCounter = () => {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(count - 1)}>Decrease</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
};

export default FunctionalCounter;`,
      runnable: false
    },
    {
      id: "react-4",
      title: "Functional component running clock.",
      question: "Create a functional component that displays a running clock and the current date.",
      code: `import React, { useState, useEffect } from 'react';

const Clock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      <h2>Date: {time.toLocaleDateString()}</h2>
      <h2>Time: {time.toLocaleTimeString()}</h2>
    </div>
  );
};

export default Clock;`,
      runnable: false
    },
    {
      id: "react-5",
      title: "Form that updates state on user input.",
      question: "Create a component with a form that updates the state based on user input.",
      code: `import React, { useState } from 'react';

const SimpleForm = () => {
  const [name, setName] = useState('');

  return (
    <div>
      <input 
        type="text" 
        value={name} 
        onChange={(e) => setName(e.target.value)} 
        placeholder="Enter your name" 
      />
      <h3>Live Preview: {name}</h3>
    </div>
  );
};

export default SimpleForm;`,
      runnable: false
    },
    {
      id: "react-6",
      title: "React application with multiple routes.",
      question: "Create a React application with multiple routes.",
      code: `import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';

const Home = () => <h2>Home Page</h2>;
const About = () => <h2>About Page</h2>;

const App = () => (
  <Router>
    <nav>
      <Link to="/">Home</Link> | <Link to="/about">About</Link>
    </nav>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
    </Routes>
  </Router>
);

export default App;`,
      runnable: false
    }
  ]
};

window.labData = labData;
