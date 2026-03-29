/*
  Beginner-friendly single-file logic for:
  - index.html
  - quiz.html
  - result.html
*/

(function () {

  // --------------------------
  // Personality data
  // --------------------------
  var personalityDescriptions = {
    silent: "Calm and observant personality.",
    angry: "Strong emotions and quick reactions.",
    creative: "Full of ideas and imagination.",
    positive: "Always sees the bright side.",
    cool: "Relaxed and composed.",
    kind: "Caring and helpful nature.",
    leader: "Takes charge and leads.",
    interesting: "Fun and engaging personality.",
    loyal: "Trustworthy and dependable.",
    unpredictable: "Full of surprises."
  };
var personalityAdvice = {
    silent: "🤫 Try to express your thoughts more confidently.",
    angry: "😡 Stay calm and think before reacting.",
    creative: "💡 Keep exploring your ideas!",
    positive: "😊 Spread positivity everywhere.",
    cool: "😎 Stay relaxed and focused.",
    kind: "🤝 Your kindness is your strength.",
    leader: "🔥 Lead with confidence.",
    interesting: "🎉 Keep being unique!",
    loyal: "🛡️ Stay true and strong.",
    unpredictable: "⚡ Balance fun with stability."
  };

  // --------------------------
  // Questions
  // --------------------------
  var questions = [
    {
      question: "When you enter a room full of people, you usually…",
      options: [
        { text: "Stay quiet and observe first", type: "silent" },
        { text: "Feel irritated if it’s too loud", type: "angry" },
        { text: "Look for something fun or new to try", type: "interesting" }
      ]
    },
    {
      question: "A friend cancels plans at the last minute. You…",
      options: [
        { text: "Stay calm and reschedule", type: "cool" },
        { text: "Get upset quickly", type: "angry" },
        { text: "Turn it into a solo adventure", type: "unpredictable" }
      ]
    },
    {
      question: "Your best strength at work is…",
      options: [
        { text: "Helping and supporting others", type: "kind" },
        { text: "Leading tasks and making decisions", type: "leader" },
        { text: "Thinking of new ideas", type: "creative" }
      ]
    },
    {
      question: "In group discussions you usually…",
      options: [
        { text: "Listen more than you speak", type: "silent" },
        { text: "Keep the mood light and hopeful", type: "positive" },
        { text: "Challenge ideas to improve them", type: "leader" }
      ]
    },
    {
      question: "When stressed, you tend to…",
      options: [
        { text: "Stay composed and handle it", type: "cool" },
        { text: "Get frustrated and snap", type: "angry" },
        { text: "Create something to express it", type: "creative" }
      ]
    },
    {
      question: "Your ideal weekend looks like…",
      options: [
        { text: "Quiet time with minimal noise", type: "silent" },
        { text: "Trying a random plan with no schedule", type: "unpredictable" },
        { text: "Hanging out and spreading good vibes", type: "positive" }
      ]
    },
    {
      question: "People often trust you because you are…",
      options: [
        { text: "Reliable and consistent", type: "loyal" },
        { text: "Honest and straightforward", type: "leader" },
        { text: "Caring and considerate", type: "kind" }
      ]
    },
    {
      question: "When learning something new, you prefer…",
      options: [
        { text: "Experimenting and exploring freely", type: "creative" },
        { text: "A structured plan and clear steps", type: "leader" },
        { text: "Watching quietly before trying", type: "silent" }
      ]
    },
    {
      question: "If someone is rude to you, you…",
      options: [
        { text: "Stay calm and don’t react much", type: "cool" },
        { text: "Feel angry and respond strongly", type: "angry" },
        { text: "Respond kindly to defuse it", type: "kind" }
      ]
    },
    {
      question: "Your friends would describe you as…",
      options: [
        { text: "Loyal and always there", type: "loyal" },
        { text: "Fun and unpredictable", type: "unpredictable" },
        { text: "Interesting and full of stories", type: "interesting" }
      ]
    },
    {
      question: "When facing a difficult problem, you…",
      options: [
        { text: "Stay positive and keep trying", type: "positive" },
        { text: "Look for a creative shortcut", type: "creative" },
        { text: "Take control and make a decision", type: "leader" }
      ]
    },
    {
      question: "At a party, you are most likely to…",
      options: [
        { text: "Talk to a few people deeply", type: "interesting" },
        { text: "Stay near the edge and observe", type: "silent" },
        { text: "Keep it cool and go with the flow", type: "cool" }
      ]
    },
    {
      question: "You feel happiest when you…",
      options: [
        { text: "Help someone feel better", type: "kind" },
        { text: "Create something you’re proud of", type: "creative" },
        { text: "See the good in a tough situation", type: "positive" }
      ]
    },
    {
      question: "Your decisions are usually based on…",
      options: [
        { text: "Logic and calm thinking", type: "cool" },
        { text: "Gut feeling in the moment", type: "unpredictable" },
        { text: "What’s best for the long run", type: "loyal" }
      ]
    },
    {
      question: "When someone shares a secret, you…",
      options: [
        { text: "Keep it safe and never share", type: "loyal" },
        { text: "Listen quietly without judging", type: "silent" },
        { text: "Encourage them with positivity", type: "positive" }
      ]
    },
    {
      question: "Your style in teamwork is…",
      options: [
        { text: "Lead and coordinate", type: "leader" },
        { text: "Support and help others succeed", type: "kind" },
        { text: "Bring new ideas and creativity", type: "creative" }
      ]
    },
    {
      question: "If plans suddenly change, you…",
      options: [
        { text: "Adapt quickly and enjoy it", type: "unpredictable" },
        { text: "Stay calm and adjust smoothly", type: "cool" },
        { text: "Try to keep everyone positive", type: "positive" }
      ]
    },
    {
      question: "When you’re quiet, it usually means…",
      options: [
        { text: "You’re thinking deeply", type: "silent" },
        { text: "You’re feeling annoyed", type: "angry" },
        { text: "You’re observing something interesting", type: "interesting" }
      ]
    },
    {
      question: "Your friends come to you for…",
      options: [
        { text: "Reliable support and loyalty", type: "loyal" },
        { text: "Leadership and advice", type: "leader" },
        { text: "Kindness and understanding", type: "kind" }
      ]
    },
    {
      question: "If you had a free day, you’d most likely…",
      options: [
        { text: "Explore a new place on impulse", type: "unpredictable" },
        { text: "Start a creative project", type: "creative" },
        { text: "Relax and stay cool", type: "cool" }
      ]
    }
  ];

  // --------------------------
  // Page Routing
  // --------------------------
  var page = getCurrentPageFile();

  if (page === "index.html" || page === "") {
    setupIndexPage();
    window.startQuiz = startQuiz;
  } else if (page === "quiz.html") {
    runWhenDomReady(setupQuizPage);
  } else if (page === "result.html") {
    runWhenDomReady(setupResultPage);
  }

  function getCurrentPageFile() {
    var path = window.location.pathname || "";
    path = path.replace(/\\/g, "/");
    return path.split("/").pop().toLowerCase();
  }

  function runWhenDomReady(callback) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", callback);
    } else {
      callback();
    }
  }

  // --------------------------
  // INDEX PAGE
  // --------------------------
  function startQuiz(event) {
    if (event) event.preventDefault();

    var name = document.getElementById("name").value.trim();
    if (!name) return alert("Enter name");

    localStorage.setItem("name", name);
    localStorage.removeItem("result");

    window.location.href = "quiz.html";
  }

  function setupIndexPage() {
    var clearBtn = document.getElementById("clearBtn");

    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        clearQuizStorage();
        location.reload();
      });
    }
  }

  // --------------------------
  // QUIZ PAGE
  // --------------------------
  function setupQuizPage() {
    var currentQuestionIndex = 0;

    var scores = {
      silent: 0, angry: 0, creative: 0, positive: 0,
      cool: 0, kind: 0, leader: 0, interesting: 0,
      loyal: 0, unpredictable: 0
    };

    var questionEl = document.getElementById("question");
    var optionsContainer = document.getElementById("options");

    showQuestion();

    function showQuestion() {
      var q = questions[currentQuestionIndex];
      questionEl.innerText = q.question;
      optionsContainer.innerHTML = "";
      var currentNumber = currentQuestionIndex + 1;
      var total = questions.length;
      var percent = Math.round((currentNumber / total) * 100);
      
      document.getElementById("progressText").textContent =
        "Question " + currentNumber + "/" + total;
      
      document.getElementById("progressPercent").textContent = percent + "%";
      
      document.getElementById("progressFill").style.width = percent + "%";
      q.options.forEach(function (opt) {
        var btn = document.createElement("button");
        btn.className = "quiz-option-btn";
        btn.innerText = opt.text;

        btn.onclick = function () {
          scores[opt.type]++;
          nextQuestion();
        };

        optionsContainer.appendChild(btn);
      });
    }

    function nextQuestion() {
      currentQuestionIndex++;
      if (currentQuestionIndex < questions.length) {
        showQuestion();
      } else {
        finishQuiz();
      }
    }

    function finishQuiz() {
      var result = Object.keys(scores).reduce((a, b) =>
        scores[a] > scores[b] ? a : b
      );

      localStorage.setItem("result", result);
      window.location.href = "result.html";
    }
  }

  // --------------------------
  // RESULT PAGE
  // --------------------------
  function setupResultPage() {

    const emojis = {
      silent: "🤫", angry: "😡", creative: "💡", positive: "😊",
      cool: "😎", kind: "🤝", leader: "🔥", interesting: "🎉",
      loyal: "🛡️", unpredictable: "⚡"
    };
  
    var name = localStorage.getItem("name");
    var result = (localStorage.getItem("result") || "").toLowerCase();
  
    var greeting = document.getElementById("resultGreeting");
    var titleEl = document.getElementById("resultTitle");
    var descEl = document.getElementById("resultDescription");
    var listEl = document.getElementById("allTypeDescriptions");
    var adviceEl = document.getElementById("resultAdvice");
    var restartBtn = document.getElementById("restartBtn"); // ✅ ADD
  
    if (!name || !result) {
      window.location.href = "index.html";
      return;
    }
  
    var emoji = emojis[result] || "";
  
    greeting.textContent = "Hello " + name + ", Your personality is: " + emoji + " " + result;
    titleEl.textContent = emoji + " " + result.toUpperCase();
    descEl.textContent = personalityDescriptions[result] || "";
  
    var adviceText = personalityAdvice[result] || "";
  
    if (adviceEl) {
      var emojiAdvice = adviceText.split(" ")[0];
      var text = adviceText.substring(2);
  
      adviceEl.innerHTML = `
        <span>${emojiAdvice}</span>
        <div>${text}</div>
      `;
    }
  
    // show all types
    var html = "";
    Object.keys(personalityDescriptions).forEach(function (t) {
      html += `<div class="type-item">
        <h3>${emojis[t]} ${t.toUpperCase()}</h3>
        <p>${personalityDescriptions[t]}</p>
      </div>`;
    });
  
    listEl.innerHTML = html;
  
    // ✅ FIXED RESTART BUTTON
    if (restartBtn) {
      restartBtn.addEventListener("click", function () {
        localStorage.clear();
        window.location.href = "index.html";
      });
    }
  }
  // --------------------------
  // UTIL
  // --------------------------
  function clearQuizStorage() {
    localStorage.clear();
  }

})();