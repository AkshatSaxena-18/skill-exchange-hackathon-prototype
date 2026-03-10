import { db } from "./firebase.js";

import {
  collection,
  addDoc,
} from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

// Pre-fill form if params exist
const urlParams = new URLSearchParams(window.location.search);
document.getElementById("teacher").value = urlParams.get("teacher") || "";
document.getElementById("skill").value = urlParams.get("skill") || "";

window.bookSession = async function (event) {
  event.preventDefault();

  let teacher = document.getElementById("teacher").value;
  let skill = document.getElementById("skill").value;
  let date = document.getElementById("date").value;
  let time = document.getElementById("time").value;

  try {
    await addDoc(collection(db, "sessions"), {
      teacher: teacher,
      skill: skill,
      date: date,
      time: time,
    });

    alert("Session Booked Successfully!");
    window.location.href = "dashboard.html";
  } catch (error) {
    console.error("Error booking session:", error);
    alert("Booking failed. Please try again.");
  }
};
