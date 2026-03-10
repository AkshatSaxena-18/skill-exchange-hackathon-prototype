import { db } from "./firebase.js";

import {
  collection,
  addDoc,
} from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

window.submitRating = async function (event) {
  event.preventDefault();

  let rating = document.getElementById("rating").value;
  let feedback = document.getElementById("feedback").value;

  try {
    await addDoc(collection(db, "ratings"), {
      rating: parseInt(rating),
      feedback: feedback,
    });

    alert("Thank you for your feedback!");
    window.location.href = "dashboard.html";
  } catch (error) {
    console.error("Error submitting rating:", error);
    alert("Submission failed. Please try again.");
  }
};
