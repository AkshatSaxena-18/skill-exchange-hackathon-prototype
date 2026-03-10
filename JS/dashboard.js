import { db } from "./firebase.js";

import {
  collection,
  getDocs,
} from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

async function loadStudents() {
  try {
    const querySnapshot = await getDocs(collection(db, "students"));

    let table = document.getElementById("studentsTable");

    querySnapshot.forEach((doc) => {
      let data = doc.data();

      table.innerHTML += `
<tr>
<td>${data.name}</td>
<td>${data.teachSkill}</td>
<td>${data.learnSkill}</td>
<td><a href="booking.html?teacher=${encodeURIComponent(data.name)}&skill=${encodeURIComponent(data.teachSkill)}" class="btn-link">Request</a></td>
</tr>
`;
    });
  } catch (error) {
    console.error("Error loading students:", error);
  }
}

loadStudents();
