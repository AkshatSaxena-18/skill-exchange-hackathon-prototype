import { db } from "./firebase.js";

import {
  collection,
  addDoc,
} from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

window.registerStudent = async function (event) {
  event.preventDefault();
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let teach = document.getElementById("teach").value;
  let learn = document.getElementById("learn").value;

  try {
    await addDoc(collection(db, "students"), {
      name: name,
      email: email,
      teachSkill: teach,
      learnSkill: learn,
    });

    alert("Registration Successful!");
    window.location.href = "dashboard.html";
  } catch (error) {
    console.error("Error registering student:", error);
    alert("Registration failed. Please try again.");
  }
};
