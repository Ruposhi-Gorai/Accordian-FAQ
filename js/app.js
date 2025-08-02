let question = document.querySelectorAll(".ques");
let answer = document.querySelectorAll(".ans");
let quesAns = document.querySelectorAll(".q-a");

// console.log(answer)
question.forEach((value, i) => {

    value.addEventListener("click", () => {
    answer[i].classList.toggle("active");
    value.lastElementChild.classList.toggle("fa-angle-up");
      value.lastElementChild.classList.toggle("fa-angle-down");
        if (value) {
            quesAns.lastElementChild.classList.remove('active');
      }

  });
});
