const addFieldBtn = document.getElementById("addFieldBtn");
const fieldType = document.getElementById("fieldType");
const fieldLabel = document.getElementById("fieldLabel");
const dynamicForm = document.getElementById("dynamicForm");
const submitFormBtn = document.getElementById("submitFormBtn");
const formDataOutput = document.getElementById("formDataOutput");

addFieldBtn.addEventListener("click", () => {
  const type = fieldType.value;
  const label = fieldLabel.value.trim();

  if (!label) {
    alert("Please enter a field label.");
    return;
  }

  const fieldDiv = document.createElement("div");
  fieldDiv.classList.add("form-field");

  const fieldLabelElement = document.createElement("label");
  fieldLabelElement.textContent = label;

  let inputElement;
  if (type === "textarea") {
    inputElement = document.createElement("textarea");
    inputElement.rows = 4;
  } else if (type === "checkbox") {
    inputElement = document.createElement("input");
    inputElement.type = "checkbox";
  } else {
    inputElement = document.createElement("input");
    inputElement.type = type;
  }

  inputElement.name = label.toLowerCase().replace(/\s+/g, "_");

  fieldDiv.appendChild(fieldLabelElement);
  fieldDiv.appendChild(inputElement);
  dynamicForm.appendChild(fieldDiv);

  fieldLabel.value = "";
});

submitFormBtn.addEventListener("click", (e) => {
  e.preventDefault();
  const formData = new FormData(dynamicForm);
  const dataObj = {};
  for (let [key, value] of formData.entries()) {
    dataObj[key] = value;
  }

  // Handle checkbox values
  dynamicForm.querySelectorAll("input[type=checkbox]").forEach(cb => {
    dataObj[cb.name] = cb.checked;
  });

  formDataOutput.textContent = JSON.stringify(dataObj, null, 2);
});
