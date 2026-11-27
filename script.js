function registerStudent(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;
    let email = document.getElementById("email").value;
    let department = document.getElementById("department").value;

    sessionStorage.setItem("name", name);
    sessionStorage.setItem("roll", roll);
    sessionStorage.setItem("email", email);
    sessionStorage.setItem("department", department);

    window.location.href = "quiz.html";
}

function submitQuiz(event) {
    event.preventDefault();

    let score = 0;

    for (let i = 1; i <= 5; i++) {
        let answer = document.querySelector(
            'input[name="q' + i + '"]:checked'
        );

        score += Number(answer.value);
    }

    sessionStorage.setItem("score", score);

    window.location.href = "thankyou.html";
}

// Display student name and result
if (window.location.pathname.endsWith("thankyou.html")) {

    let name = sessionStorage.getItem("name");
    let score = sessionStorage.getItem("score");

    document.getElementById("studentName").innerHTML =
        "Hello, " + name + "!";

    document.getElementById("result").innerHTML =
        "Your Score: " + score + " / 5";
}