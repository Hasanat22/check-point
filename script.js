document.addEventListener("DOMContentLoaded", () => {
  const sidebarItems = document.querySelectorAll("aside li");

  const contentSections = document.querySelectorAll(
    "#myday-section, #important-section, #planned-section, #alltasks-section"
  );

  const sectionMap = {
    myday: "myday-section",
    important: "important-section",
    planned: "planned-section",
    "all-tasks": "alltasks-section",
  };

  function showSection(targetId) {
    contentSections.forEach((section) => {
      section.style.display = "none";
    });

    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      targetSection.style.display = "block";
      if (targetId === "alltasks-section") {
        populateAllTasksSection();
      }
    }
  }

  showSection("myday-section");

  sidebarItems.forEach((item) => {
    item.addEventListener("click", (event) => {
      document
        .querySelectorAll("aside li")
        .forEach((li) => li.classList.remove("active"));
      event.currentTarget.classList.add("active");

      const parentDivClasses = Array.from(
        event.currentTarget.closest("div").classList
      );

      const sectionKey = Object.keys(sectionMap).find((key) =>
        parentDivClasses.includes(key)
      );

      if (sectionKey) {
        showSection(sectionMap[sectionKey]);
      }
    });
  });

  const myDayLi = document.querySelector(".myday li");
  if (myDayLi) {
    myDayLi.classList.add("active");
  }

  const addTaskButtons = document.querySelectorAll("button.add-task");
  const overlay = document.querySelector(".popup-overlay");
  const addTaskContainer = document.querySelector(".add-task-container");
  const closeButton = document.querySelector(
    ".add-task-container .close-button"
  );
  const cancelButton = document.querySelector(
    ".add-task-container .cancel-button"
  );
  const myDaySection = document.getElementById("myday-section");
  const emptyState = myDaySection.querySelector(".empty-state");

  function showForm() {
    overlay.classList.add("active");
    addTaskContainer.style.display = "block";
    document.body.style.overflow = "hidden";
  }

  function hideForm() {
    overlay.classList.remove("active");
    addTaskContainer.style.display = "none";
    document.body.style.overflow = "";
  }

  addTaskButtons.forEach((button) => {
    button.addEventListener("click", showForm);
  });

  closeButton.addEventListener("click", hideForm);
  cancelButton.addEventListener("click", hideForm);

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) {
      hideForm();
    }
  });

 

  const allTasksSummaryText = document.querySelector(
    "#alltasks-section .all-tasks-summary"
  );
  const importantProgressText = document.querySelector(
    "#important-section #progress p"
  );
  const plannedHeaderCount = document.querySelector("#planned-section .text p");

  const plannedOverdueInput = document.querySelector(
    '#overdue input[type="number"]'
  );
  const plannedTodayInput = document.querySelector(
    '#today input[type="number"]'
  );
  const plannedTomorrowInput = document.querySelector(
    '#Tomorrow input[type="number"]'
  );
  const plannedThisDayInput = document.querySelector(
    '#thisday input[type="number"]'
  );

  const allTasksWorkCountInput = document.querySelector(
    '.work-group input[type="number"]'
  );
  const allTasksPersonalCountInput = document.querySelector(
    '.personal-group input[type="number"]'
  );

  function updateTaskCounters() {
  
    const allTasks = document.querySelectorAll(
      "#important-section .task, #planned-section .task"
    );
    const totalTasks = allTasks.length;

    const completedTasks = document.querySelectorAll(
      'main .task-header input[type="checkbox"]:checked'
    ).length;

    if (allTasksSummaryText) {
      allTasksSummaryText.textContent = `${totalTasks} total. ${completedTasks} completed`;
    }

    if (importantProgressText) {
      importantProgressText.textContent = `${completedTasks} of ${totalTasks} completed`;
    }

    if (plannedHeaderCount) {
      plannedHeaderCount.textContent = `${totalTasks} tasks`;
    }

    const overdueCompleted = document.querySelectorAll(
      '#overdue .task-header input[type="checkbox"]:checked'
    ).length;
    const todayCompleted = document.querySelectorAll(
      '#today .task-header input[type="checkbox"]:checked'
    ).length;
    const tomorrowCompleted = document.querySelectorAll(
      '#Tomorrow .task-header input[type="checkbox"]:checked'
    ).length;
    const thisDayCompleted = document.querySelectorAll(
      '#thisday .task-header input[type="checkbox"]:checked'
    ).length;

    if (plannedOverdueInput) plannedOverdueInput.value = overdueCompleted;
    if (plannedTodayInput) plannedTodayInput.value = todayCompleted;
    if (plannedTomorrowInput) plannedTomorrowInput.value = tomorrowCompleted;
    if (plannedThisDayInput) plannedThisDayInput.value = thisDayCompleted;

    const allWorkTasks = document.querySelectorAll(
      '#important-section .task[data-category="work"], #planned-section .task[data-category="work"]'
    ).length;
    const allPersonalTasks = document.querySelectorAll(
      '#important-section .task[data-category="personal"], #planned-section .task[data-category="personal"]'
    ).length;

    if (allTasksWorkCountInput) allTasksWorkCountInput.value = allWorkTasks;
    if (allTasksPersonalCountInput)
      allTasksPersonalCountInput.value = allPersonalTasks;

    const myDayTasks = document.querySelectorAll("#myday-section .task");
    if (myDayTasks.length > 0) {
      if (emptyState) emptyState.style.display = "none";
    } else {
      if (emptyState) emptyState.style.display = "block";
    }
  }


  function setupTaskListeners() {
    document
      .querySelectorAll('main .task-header input[type="checkbox"]')
      .forEach((checkbox) => {
        checkbox.removeEventListener("change", updateTaskCounters);
        checkbox.addEventListener("change", updateTaskCounters);
      });
  }

  function populateAllTasksSection() {
    const workGroup = document.querySelector(".work-group");
    const personalGroup = document.querySelector(".personal-group");

    workGroup.querySelectorAll(".task").forEach((t) => t.remove());
    personalGroup.querySelectorAll(".task").forEach((t) => t.remove());

    const sourceTasks = document.querySelectorAll(
      "#important-section .task, #planned-section .task"
    );

    sourceTasks.forEach((task) => {
      const category = task.getAttribute("data-category");
      const clone = task.cloneNode(true);

      if (category === "work") {
        workGroup.appendChild(clone);
      } else if (category === "personal") {
        personalGroup.appendChild(clone);
      }
    });

    setupTaskListeners();

    applyAllTasksFilter();
  }

  function applyAllTasksFilter() {
    const activeBtn = document.querySelector(
      "#alltasks-section .btns .btn.active-filter"
    );
    const filter = activeBtn
      ? activeBtn.textContent.trim().toLowerCase()
      : "all";

    const workGroup = document.querySelector(".work-group");
    const personalGroup = document.querySelector(".personal-group");

    workGroup.style.display =
      filter === "all" || filter === "work" ? "block" : "none";
    personalGroup.style.display =
      filter === "all" || filter === "personal" ? "block" : "none";
  }

  document.querySelectorAll("#alltasks-section .btns .btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      document
        .querySelectorAll("#alltasks-section .btns .btn")
        .forEach((b) => b.classList.remove("active-filter"));
      this.classList.add("active-filter");

      populateAllTasksSection();
    });
  });

  setupTaskListeners();
  updateTaskCounters();
  populateAllTasksSection();
  applyAllTasksFilter();

 
  const addTaskFormButton = document.querySelector(
    ".add-task-container .add-task-button"
  );

  addTaskFormButton.addEventListener("click", (e) => {
    e.preventDefault();

    const titleInput = document.getElementById("task-title");
    const dueDateInput = document.getElementById("due-date");
    const selectedPriorityBtn = document.querySelector(
      ".priority-options button.selected"
    );

    const title = titleInput.value.trim();
    const dueDate = dueDateInput.value.trim() || "No Date";
    const priority = selectedPriorityBtn
      ? selectedPriorityBtn.getAttribute("data-priority")
      : "medium";

    if (title === "") {
      alert("Please enter a task title.");
      return;
    }

    const newTaskId = "t-" + Date.now();

    const taskCategory =
      priority === "high" || priority === "medium" ? "work" : "personal";
    const priorityText = priority.charAt(0).toUpperCase() + priority.slice(1);
    const taskDate =
      dueDate === "No Date" ? new Date().toISOString().split("T")[0] : dueDate; // لتحديد تاريخ افتراضي

    const newTaskElement = document.createElement("div");
    newTaskElement.classList.add("task");
    newTaskElement.setAttribute("data-category", taskCategory);
    newTaskElement.setAttribute("data-date", taskDate);

    newTaskElement.innerHTML = `
            <div class="task-header">
                <input type="checkbox" id="${newTaskId}" />
                <label for="${newTaskId}">${title}</label>
                <img src="star.png" alt="star" class="star" /> 
            </div>
            <div class="details">
                <span class="${taskCategory}">${priorityText}</span> • ${dueDate}
            </div>
        `;

    const myDayContent = document.querySelector("#myday-section");
    if (emptyState && myDayContent.contains(emptyState)) {
      myDayContent.insertBefore(newTaskElement, emptyState);
    } else {
      myDayContent.appendChild(newTaskElement);
    }

    const importantSection = document.querySelector("#important-section");
    importantSection.appendChild(newTaskElement.cloneNode(true));

    titleInput.value = "";
    dueDateInput.value = "";
    document
      .querySelectorAll(".priority-options button")
      .forEach((btn) => btn.classList.remove("selected"));
    document
      .querySelector('.priority-options button[data-priority="medium"]')
      .classList.add("selected");

    hideForm();

    setupTaskListeners();
    updateTaskCounters();
    populateAllTasksSection(); 

    document.querySelector(".myday li").click();
  });

  document.querySelectorAll(".priority-options button").forEach((button) => {
    button.addEventListener("click", function () {
      document
        .querySelectorAll(".priority-options button")
        .forEach((btn) => btn.classList.remove("selected"));
      this.classList.add("selected");
    });
  });
});
