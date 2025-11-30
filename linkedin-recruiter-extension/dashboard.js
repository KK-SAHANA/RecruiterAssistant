async function loadProfiles() {
  try {
    const res = await fetch("http://localhost:3000/api/profiles");
    const profiles = await res.json();

    const table = document.querySelector("#profilesTable tbody");
    table.innerHTML = ""; // clear old rows

    profiles.forEach(profile => {
      const row = document.createElement("tr");

      row.innerHTML = `
        <td><a href="${profile.url}" target="_blank">${profile.url}</a></td>
        <td><input class="name" value="${profile.name || ""}" placeholder="Enter name"></td>
        <td><input class="location" value="${profile.location || ""}" placeholder="Enter location"></td>
        <td><input class="education" value="${profile.education || ""}" placeholder="Enter education"></td>
        <td><input class="skills" value="${(profile.skills || []).join(", ")}" placeholder="Skill1, Skill2"></td>
        <td><button class="save-btn">Save</button></td>
      `;

      const saveBtn = row.querySelector(".save-btn");
      saveBtn.addEventListener("click", async () => {
        const data = {
          name: row.querySelector(".name").value,
          location: row.querySelector(".location").value,
          education: row.querySelector(".education").value,
          skills: row.querySelector(".skills").value
            .split(",")
            .map(s => s.trim())
            .filter(Boolean)
        };

        try {
          const res = await fetch(
            `http://localhost:3000/api/profiles/${encodeURIComponent(profile.url)}`,
            {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(data)
            }
          );

          if (res.ok) {
            alert("Details saved to DB!");
          } else {
            alert("Failed to update DB!");
          }
        } catch (err) {
          console.error("PUT error:", err);
          alert("Backend not reachable!");
        }
      });

      table.appendChild(row);
    });
  } catch (err) {
    console.error("GET /api/profiles failed:", err);
    alert("Could not load profiles from backend.");
  }
}

// 🔍 Search Feature
function filterProfiles() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const rows = document.querySelectorAll("#profilesTable tbody tr");

  rows.forEach(row => {
    const name = row.querySelector(".name").value.toLowerCase();
    const location = row.querySelector(".location").value.toLowerCase();
    const skills = row.querySelector(".skills").value.toLowerCase();

    if (
      name.includes(query) ||
      location.includes(query) ||
      skills.includes(query)
    ) {
      row.style.display = "";
    } else {
      row.style.display = "none";
    }
  });
}

document.getElementById("searchBtn").addEventListener("click", filterProfiles);
document.getElementById("searchInput").addEventListener("keyup", filterProfiles);

// Load everything when dashboard opens
window.addEventListener("DOMContentLoaded", loadProfiles);
