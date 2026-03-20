 const taskInput = document.getElementById("taskInput");
    const addBtn = document.getElementById("addBtn");
    const voiceBtn = document.getElementById("voiceBtn");
    const taskList = document.getElementById("taskList");
    const statusText = document.getElementById("statusText");

    function addTask(taskText) {
      if (taskText.trim() === "") return;

      const li = document.createElement("li");

      const span = document.createElement("span");
      span.className = "task-text";
      span.textContent = taskText;

      span.addEventListener("click", () => {
        li.classList.toggle("completed");
      });

      const deleteBtn = document.createElement("button");
      deleteBtn.className = "delete-btn";
      deleteBtn.textContent = "Delete";

      deleteBtn.addEventListener("click", () => {
        li.remove();
      });

      li.appendChild(span);
      li.appendChild(deleteBtn);
      taskList.appendChild(li);

      taskInput.value = "";
      statusText.textContent = "Task added successfully ✅";
    }

    addBtn.addEventListener("click", () => {
      addTask(taskInput.value);
    });

    taskInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        addTask(taskInput.value);
      }
    });

    // Web Speech API
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.lang = "en-US";
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      voiceBtn.addEventListener("click", () => {
        recognition.start();
        voiceBtn.classList.add("listening");
        voiceBtn.textContent = "🎙 Listening...";
        statusText.textContent = "Listening... Speak now";
      });

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        taskInput.value = transcript;
        statusText.textContent = `You said: "${transcript}"`;
        addTask(transcript);
      };

      recognition.onend = () => {
        voiceBtn.classList.remove("listening");
        voiceBtn.textContent = "🎤 Speak";
      };

      recognition.onerror = (event) => {
        voiceBtn.classList.remove("listening");
        voiceBtn.textContent = "🎤 Speak";
        statusText.textContent = "Voice recognition error: " + event.error;
      };
    } else {
      voiceBtn.disabled = true;
      voiceBtn.textContent = "Not Supported";
      statusText.textContent = "Web Speech API is not supported in this browser.";
    }