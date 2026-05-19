 // =========================
    // Constructor Function
    // =========================
    function Student(name, age, course) {
      this.name = name;
      this.age = age;
      this.course = course;

      // Object Method
      this.introduce = function () {
        return `Hi, I am ${this.name}, studying ${this.course}.`;
      };

      this.courseDetails = function () {
        return `${this.name} is enrolled in ${this.course}.`;
      };
    }

    // Array to store students
    const students = [];

    // =========================
    // Add Student Function
    // =========================
    function addStudent() {

      const name = document.getElementById("name").value;
      const age = document.getElementById("age").value;
      const course = document.getElementById("course").value;

      if(name === "" || age === "" || course === ""){
        alert("Please fill all fields!");
        return;
      }

      // Create object using constructor
      const student = new Student(name, age, course);

      // Store in array
      students.push(student);

      // Render data
      displayStudents();

      // Clear form
      document.getElementById("name").value = "";
      document.getElementById("age").value = "";
      document.getElementById("course").value = "";
    }

    // =========================
    // Display Students
    // =========================
    function displayStudents(){

      const studentList = document.getElementById("studentList");
      studentList.innerHTML = "";

      students.forEach((student, index) => {

        const card = document.createElement("div");
        card.classList.add("student-card");

        card.innerHTML = `
          <h3>${student.name}</h3>
          <p><strong>Age:</strong> ${student.age}</p>
          <p><strong>Course:</strong> ${student.course}</p>

          <button onclick="showIntro(${index})">
            Introduce
          </button>

          <button onclick="showCourse(${index})">
            Course Info
          </button>
        `;

        studentList.appendChild(card);
      });

      // Update counter
      document.getElementById("studentCount").innerText = students.length;
    }

    // =========================
    // Object Method Actions
    // =========================
    function showIntro(index){
      alert(students[index].introduce());
    }

    function showCourse(index){
      alert(students[index].courseDetails());
    }

    // =========================
    // Digital Clock Feature
    // =========================
    function updateClock(){

      const now = new Date();

      let hours = now.getHours().toString().padStart(2, '0');
      let minutes = now.getMinutes().toString().padStart(2, '0');
      let seconds = now.getSeconds().toString().padStart(2, '0');

      document.getElementById("clock").innerText =
        `${hours}:${minutes}:${seconds}`;
    }

    // Live Clock using setInterval()
    setInterval(updateClock, 1000);

    // Initial clock call
    updateClock();
