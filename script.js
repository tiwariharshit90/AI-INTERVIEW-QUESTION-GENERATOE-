// ---------------------------------------------------
// AI Interview Question Generator
// This js file has all the questions and logic
// ---------------------------------------------------


// -------- showing current date and time on page load --------
function showDateTime() {
  var now = new Date();
  var dateString = now.toLocaleDateString();
  var timeString = now.toLocaleTimeString();
  document.getElementById("dateTime").innerHTML = "Date: " + dateString + " | Time: " + timeString;
}
// calling the function once when page loads
showDateTime();


// -------- checking if name field is empty or not --------
// this function runs every time user types something in name box
function checkName() {
  var nameValue = document.getElementById("nameInput").value;

  // trim removes extra spaces from start and end
  if (nameValue.trim() === "") {
    document.getElementById("generateBtn").disabled = true;
  } else {
    document.getElementById("generateBtn").disabled = false;
  }
}


// -------- dark mode / light mode toggle --------
// this function runs when the Dark Mode button is clicked
function toggleMode() {

  // toggling the "dark-mode" class on the body tag
  document.body.classList.toggle("dark-mode");

  var modeButton = document.getElementById("modeBtn");

  // changing button text depending on current mode
  if (document.body.classList.contains("dark-mode")) {
    modeButton.innerHTML = "Light Mode";
  } else {
    modeButton.innerHTML = "Dark Mode";
  }
}


// ---------------------------------------------------
// question bank
// all questions are stored language wise and difficulty wise
// each list has 10 questions so it works with the
// "no. of questions" dropdown (3, 5, 7, 10)
// ---------------------------------------------------

var questionBank = {

  "C": {
    "Easy": [
      "What is a variable in C?",
      "What is the use of printf() function?",
      "What are data types in C?",
      "What is the difference between = and == in C?",
      "What is the use of scanf() function?",
      "What is a keyword in C language?",
      "What is the size of int data type?",
      "What is a token in C?",
      "What is the use of a semicolon in C?",
      "What is the difference between local and global variable?"
    ],
    "Medium": [
      "What is a pointer in C?",
      "What is the difference between array and pointer?",
      "What is recursion in C?",
      "What is the use of malloc() function?",
      "What is a structure in C?",
      "What is the difference between while and do-while loop?",
      "What is a null pointer?",
      "What is type casting in C?",
      "What is the use of break and continue statement?",
      "What is a function prototype?"
    ],
    "Hard": [
      "What is dynamic memory allocation?",
      "What is a dangling pointer?",
      "Explain the concept of function pointers.",
      "What is the difference between calloc() and malloc()?",
      "What is a memory leak in C?",
      "Explain storage classes in C.",
      "What is the difference between structure and union?",
      "What is a segmentation fault?",
      "What is the use of realloc() function?",
      "What is the difference between call by value and call by reference?"
    ]
  },

  "C++": {
    "Easy": [
      "What is a class in C++?",
      "What is an object in C++?",
      "What is the difference between C and C++?",
      "What is cin and cout used for?",
      "What is a constructor?",
      "What is the use of namespace std?",
      "What are the basic data types in C++?",
      "What is the use of the new keyword in C++?",
      "What is an access specifier?",
      "What is the difference between public and private?"
    ],
    "Medium": [
      "What is inheritance in C++?",
      "What is polymorphism in C++?",
      "What is function overloading?",
      "What is the difference between struct and class?",
      "What is encapsulation?",
      "What is a destructor?",
      "What is operator overloading?",
      "What is an abstract class in C++?",
      "What is the this pointer used for?",
      "What is a static member function?"
    ],
    "Hard": [
      "What is virtual function in C++?",
      "What is the difference between overloading and overriding?",
      "What is a friend function?",
      "What is multiple inheritance?",
      "What is exception handling in C++?",
      "What is the diamond problem in inheritance?",
      "Explain templates in C++.",
      "What is a pure virtual function?",
      "What is the difference between shallow copy and deep copy?",
      "What is the use of the virtual destructor?"
    ]
  },

  "Java": {
    "Easy": [
      "What is Java?",
      "What is JVM?",
      "What is the main method used for in Java?",
      "What are data types in Java?",
      "What is a class in Java?",
      "What is the difference between JDK and JRE?",
      "What is an object in Java?",
      "What is the use of the new keyword in Java?",
      "What is a package in Java?",
      "What is the difference between == and equals() method?"
    ],
    "Medium": [
      "What is inheritance in Java?",
      "What is method overloading?",
      "What is the difference between abstract class and interface?",
      "What is exception handling in Java?",
      "What is a constructor in Java?",
      "What is the use of 'this' keyword?",
      "What is encapsulation in Java?",
      "What is the super keyword used for?",
      "What is method overriding?",
      "What is the difference between checked and unchecked exception?"
    ],
    "Hard": [
      "What is multithreading in Java?",
      "What is garbage collection in Java?",
      "What is the difference between overloading and overriding?",
      "What are collections in Java?",
      "What is the use of final keyword?",
      "Explain the concept of synchronization.",
      "What is the difference between HashMap and HashTable?",
      "What is the difference between String and StringBuffer?",
      "What is a thread's life cycle?",
      "What is the difference between ArrayList and LinkedList?"
    ]
  },

  "Python": {
    "Easy": [
      "What is Python?",
      "What are variables in Python?",
      "What is the use of print() function?",
      "What are lists in Python?",
      "What is indentation in Python?",
      "What is the difference between list and tuple?",
      "What are comments in Python?",
      "What is a dictionary used for?",
      "What is the difference between input() and print()?",
      "What is a Python interpreter?"
    ],
    "Medium": [
      "What are functions in Python?",
      "What is a dictionary in Python?",
      "What is the difference between append() and extend()?",
      "What are loops in Python?",
      "What is exception handling in Python?",
      "What is a module in Python?",
      "What is the use of self keyword?",
      "What is a package in Python?",
      "What is the difference between range() and len()?",
      "What are default arguments in a function?"
    ],
    "Hard": [
      "What are lambda functions in Python?",
      "What is the difference between deep copy and shallow copy?",
      "What are decorators in Python?",
      "What is the use of generators?",
      "What is multithreading in Python?",
      "What is the Global Interpreter Lock (GIL)?",
      "What is the difference between list comprehension and normal loop?",
      "What are *args and **kwargs used for?",
      "What is the difference between is and == in Python?",
      "What is a virtual environment in Python?"
    ]
  },

  "JavaScript": {
    "Easy": [
      "What is JavaScript?",
      "What are variables in JavaScript?",
      "What is the difference between var, let and const?",
      "What is a function in JavaScript?",
      "What are data types in JavaScript?",
      "What is the use of console.log()?",
      "What is an array in JavaScript?",
      "What is the use of alert() function?",
      "What is a string in JavaScript?",
      "What is the difference between == and typeof?"
    ],
    "Medium": [
      "What is DOM in JavaScript?",
      "What is an event in JavaScript?",
      "What is the difference between == and ===?",
      "What are objects in JavaScript?",
      "What is a callback function?",
      "What is the use of JSON?",
      "What is the difference between local and global variables?",
      "What is the use of addEventListener()?",
      "What is an array method like map() used for?",
      "What is the difference between innerHTML and innerText?"
    ],
    "Hard": [
      "What is a closure in JavaScript?",
      "What is hoisting in JavaScript?",
      "What is the difference between synchronous and asynchronous code?",
      "What is the use of promises?",
      "What is event bubbling?",
      "What is the difference between null and undefined?",
      "What is the 'this' keyword in JavaScript?",
      "What is the difference between let and var in terms of scope?",
      "What is an IIFE in JavaScript?",
      "What is the use of the async and await keywords?"
    ]
  }

};


// ---------------------------------------------------
// this function picks random questions from the array
// without repeating same question twice
// howMany tells how many questions we need
// ---------------------------------------------------
function getRandomQuestions(fullList, howMany) {

  // making a copy of the array so original array is not disturbed
  var tempList = fullList.slice();
  var selected = [];

  // if user asked for more questions than we have, just give all of them
  if (howMany > tempList.length) {
    howMany = tempList.length;
  }

  for (var i = 0; i < howMany; i++) {
    var randomIndex = Math.floor(Math.random() * tempList.length);
    selected.push(tempList[randomIndex]);

    // removing the picked question so it does not repeat
    tempList.splice(randomIndex, 1);
  }

  return selected;
}


// ---------------------------------------------------
// main function that runs when Generate button is clicked
// ---------------------------------------------------
function generateQuestions() {

  var studentName = document.getElementById("nameInput").value;
  var language = document.getElementById("languageSelect").value;
  var difficulty = document.getElementById("difficultySelect").value;

  // getting how many questions the user wants
  // parseInt converts the dropdown text value into a number
  var questionCount = parseInt(document.getElementById("countSelect").value);

  // extra check just in case
  if (studentName.trim() === "") {
    alert("Please enter your name first!");
    return;
  }

  // getting the correct list of questions from question bank
  var questionList = questionBank[language][difficulty];

  // getting random questions from that list based on selected count
  var finalQuestions = getRandomQuestions(questionList, questionCount);

  // showing the good luck message
  document.getElementById("luckMessage").innerHTML = "Best of Luck for Your Interview, " + studentName + "!";

  // building the html for questions with serial numbers
  var outputHTML = "";
  for (var i = 0; i < finalQuestions.length; i++) {
    outputHTML = outputHTML + "<div class='question-line'>" + (i + 1) + ". " + finalQuestions[i] + "</div>";
  }

  // displaying the questions on the page
  document.getElementById("questionArea").innerHTML = outputHTML;
}


// ---------------------------------------------------
// this function clears everything when Reset button is clicked
// ---------------------------------------------------
function resetForm() {
  document.getElementById("nameInput").value = "";
  document.getElementById("languageSelect").selectedIndex = 0;
  document.getElementById("difficultySelect").selectedIndex = 0;
  document.getElementById("countSelect").selectedIndex = 1; // back to default 5
  document.getElementById("luckMessage").innerHTML = "";
  document.getElementById("questionArea").innerHTML = "";

  // disabling generate button again since name is now empty
  document.getElementById("generateBtn").disabled = true;
}
