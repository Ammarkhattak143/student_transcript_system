const form = document.getElementById("studentForm");

form.addEventListener("submit", async (event) => {

  event.preventDefault();

  const student = {
    Reg_id: document.getElementById("Reg_id").value,
    First_name: document.getElementById("First_name").value,
    Last_name: document.getElementById("Last_name").value,
    Age: document.getElementById("Age").value
  };

  const response = await fetch(
    "http://localhost:5000/api/students/add",
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify(student)
    }
  );

  const data = await response.json();

  document.getElementById("message").textContent =
    data.message;

  form.reset();

});