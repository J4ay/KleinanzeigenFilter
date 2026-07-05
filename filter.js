// --- Storage Access ---

async function getExcludeWordFromStorage() {
  try {
    const { excludeWord } = await chrome.storage.local.get("excludeWord");
    return excludeWord;
  } catch (err) {
    console.error("Storage read error:", err);
    return "";
  }
}

async function getExactWordFromStorage() {
  try {
    const { exactWord } = await chrome.storage.local.get("exactWord");
    return exactWord;
  } catch (err) {
    console.error("Storage read error:", err);
    return "";
  }
}

function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  Object.assign(node, props);
  children.forEach(c => c && node.appendChild(c));
  return node;
}

// --- Styles ---

function ensureFilterInputStyles() {
  if (document.getElementById("filter-input-styles")) return;

  const style = document.createElement("style");
  style.id = "filter-input-styles";
  style.textContent = `
    .filter-input {
      border: 1px solid #95958e;
      border-radius: 8px;
      box-sizing: border-box;
      outline: none;
      transition: border-color 120ms ease, box-shadow 120ms ease;
    }

    .filter-input:hover {
      border-color: #0c0c0b;
    }

    .filter-input:focus {
      border-color: #0c0c0b;
      box-shadow: inset 0 0 0 1px #0c0c0b;
    }
  `;
  document.head.appendChild(style);
}

// --- UI Creation ---

async function createFilterUI(useToggle = false) {
  ensureFilterInputStyles();
  const excludeFieldValue = await getExcludeWordFromStorage();
  const exactFieldValue = await getExactWordFromStorage();
  const sectionClassName = useToggle ? "mt-small border-t border-utilityNonessential pt-small" : "";
  const headingClassName = useToggle ? "font-strong" : "";

  // Create Exact Filter Section

  const exactSection = el("section", { className: sectionClassName });

  // insert section as second-to-last child of filterBox
  if (filterBox && filterBox.children && filterBox.children.length > 0) {
    const lastChild = filterBox.children[filterBox.children.length - 1];
    filterBox.insertBefore(exactSection, lastChild);
  } else {
    filterBox.appendChild(exactSection);
  }

  const exactInfoText = el("h3", { innerText: "Enthält", className: headingClassName });
  const exactHeader = el("header");
  exactHeader.appendChild(exactInfoText);
  exactSection.appendChild(exactHeader);

  const exactInputField = el("input", {
    type: "text",
    id: "exactInput",
    className: "filter-input",
    value: exactFieldValue ?? "",
    placeholder: "Wort, \"Genaues Wort\"",
    style: "padding: 8px; width: 100%;"
  });

  const exactApplyButton = el(
    "button",
    {
      className: "",
      style: "margin-left: 5px; text-align: center; padding: 10px 6px; border-radius: 14px; background-color: #b5e941; cursor: pointer; color: #326916; font-weight: bold;",
      innerText: ">",
    }
  );

  const exactInputDiv = el("div", { style: "margin: 12px 0 8px 0; display: flex;" }, exactInputField);

  if ((exactInputField.value || "").length > 0) {
    const clearButton = el("button", {
      innerText: "X",
      type: "button",
      style: "margin-left: 5px; text-align: center; padding: 10px 6px; border-radius: 14px; background-color: #b5e941; cursor: pointer; color: #326916; font-weight: bold;"
    });

    clearButton.addEventListener("click", () => {
      chrome.storage.local.set({ exactWord: "" }).then(() => {
        location.reload();
      });
    });

    exactInputDiv.appendChild(clearButton);
  }

  exactInputDiv.appendChild(exactApplyButton);
  exactSection.appendChild(exactInputDiv);

  function handleExactInput() {
    let val = document.getElementById("exactInput").value;

    val = val
      .split(",")
      .map(w => w.trim())
      .filter(w => w.length > 0)
      .filter((w, i, arr) => arr.indexOf(w) === i)
      .join(", ");

    chrome.storage.local.set({ exactWord: val }).then(() => {
      location.reload();
    });
  }

  exactApplyButton.addEventListener("click", handleExactInput);

  exactInputField.addEventListener("keyup", (e) => {
    if (e.key === "Enter") {
      setTimeout(handleExactInput, 0);
    }
  });


  // Create Exclude Filter Section

  const excludeSection = el("section", { className: sectionClassName });

  // insert section after exactSection
  if (exactSection.nextSibling) {
    filterBox.insertBefore(excludeSection, exactSection.nextSibling);
  } else {
    filterBox.appendChild(excludeSection);
  }

  const excludeInfoText = el("h3", { innerText: "Ausschließen", className: headingClassName });
  const excludeHeader = el("header");
  excludeHeader.appendChild(excludeInfoText);
  excludeSection.appendChild(excludeHeader);

  const excludeInputField = el("input", {
    type: "text",
    id: "excludeInput",
    className: "filter-input",
    value: excludeFieldValue ?? "",
    placeholder: "Wort, \"Genaues Wort\"",
    style: "padding: 8px; width: 100%;"
  });

  const excludeApplyButton = el(
    "button",
    {
      className: "",
      style: "margin-left: 5px; text-align: center; padding: 10px 6px; border-radius: 14px; background-color: #b5e941; cursor: pointer; color: #326916; font-weight: bold;",
      innerText: ">",
    }
  );

  const excludeInputDiv = el("div", { style: "margin: 12px 0 8px 0; display: flex;" }, excludeInputField);

  if ((excludeInputField.value || "").length > 0) {
    const clearButton = el("button", {
      innerText: "X",
      type: "button",
      style: "margin-left: 5px; text-align: center; padding: 10px 6px; border-radius: 14px; background-color: #b5e941; cursor: pointer; color: #326916; font-weight: bold;"
    });

    clearButton.addEventListener("click", () => {
      chrome.storage.local.set({ excludeWord: "" }).then(() => {
        location.reload();
      });
    });

    excludeInputDiv.appendChild(clearButton);
  }

  excludeInputDiv.appendChild(excludeApplyButton);
  excludeSection.appendChild(excludeInputDiv);

  function handleExcludeInput() {
    let val = document.getElementById("excludeInput").value;

    val = val
      .split(",")
      .map(w => w.trim())
      .filter(w => w.length > 0)
      .filter((w, i, arr) => arr.indexOf(w) === i)
      .join(", ");

    chrome.storage.local.set({ excludeWord: val }).then(() => {
      location.reload();
    });
  }

  excludeApplyButton.addEventListener("click", handleExcludeInput);

  excludeInputField.addEventListener("keyup", (e) => {
    if (e.key === "Enter") {
      setTimeout(handleExcludeInput, 0);
    }
  });
}

// --- Filtering Logic ---

function deleteExcludeListings(excludeWord) {
  if (!excludeWord) return;
  if (!titleOfItem || titleOfItem.length === 0) return;

  const words = excludeWord
    .split(",")
    .map(w => w.trim().toLowerCase())
    .filter(Boolean);

  let counter = 0;

  for (const title of titleOfItem) {
    const titleText = title.innerText.toLowerCase();
    const shouldHide = words.some(w => {
      if (w.startsWith('"') && w.endsWith('"')) {
        const exact = w.slice(1, -1);
        return titleText.split(/\s+/).includes(exact);
      }
      return titleText.includes(w);
    });

    if (shouldHide) {
      if (!toggleState) {
        // Find the main listing <li>
        const item =
          title.closest(".ad-listitem.fully-clickable-card") ||
          title.closest(".ad-listitem");

        if (!item) continue;

        // Hide the main listing
        item.style.display = "none";
        counter++;

        // Remove the FOLLOWING sibling if it is <li class="ad-listitem">
        let next = item.nextElementSibling;
        if (next && next.classList.contains("ad-listitem") &&
          !next.classList.contains("fully-clickable-card")) {
          next.style.display = "none";
        }
      } else {
        // Find closest list element
        const item =
          title.closest("li")

        if (!item) continue;
        // Hide the main listing
        item.style.display = "none";
        counter++;
      }
    }
  }

  console.log("Total listings excluded:", counter);
}

function deleteNonExactListings(exactWord) {
  if (!exactWord) return;
  if (!titleOfItem || titleOfItem.length === 0) return;

  const words = exactWord
    .split(",")
    .map(w => w.trim().toLowerCase())
    .filter(Boolean);
  let counter = 0;
  for (const title of titleOfItem) {
    const titleText = title.innerText.toLowerCase();
    const shouldKeep = words.some(w => {
      if (w.startsWith('"') && w.endsWith('"')) {
        const exact = w.slice(1, -1);
        return titleText.split(/\s+/).includes(exact);
      }
      return titleText.includes(w);
    });
    if (!shouldKeep) {
      if (!toggleState) {
        // Find the main listing <li>
        const item =
          title.closest(".ad-listitem.fully-clickable-card") ||
          title.closest(".ad-listitem");

        if (!item) continue;

        item.style.display = "none";
        counter++;

        let next = item.nextElementSibling;
        if (next && next.classList.contains("ad-listitem") &&
          !next.classList.contains("fully-clickable-card")) {
          next.style.display = "none";
        }
      } else {
        // Find the main listing <li>
        const item =
          title.closest("li")
        if (!item) continue;
        item.style.display = "none";
        counter++;
      }
    }
  }

  console.log("Total listings excluded (non-exact):", counter);
}

// --- Initialization ---

let toggleState = false;

let filterBox = document.getElementsByClassName("browsebox contentbox surface")[0];
let titleOfItem = document.getElementsByClassName("ellipsis");

if (!filterBox) {
  toggleState = true;
  filterBox = document.getElementsByClassName("box-border w-full rounded-xsmall bg-surface p-small")[0];
  titleOfItem = document.getElementsByClassName("mb-xsmall line-clamp-2 text-title3 font-strong hover:underline");
}

if (filterBox && toggleState) {
  createFilterUI(true);
}
else if (filterBox) {
  createFilterUI();
  deleteExcludeListings(excludeWord);
}

getExcludeWordFromStorage().then((excludeWord) => {
  if (filterBox) {
    deleteExcludeListings(excludeWord);
  }
});

getExactWordFromStorage().then((exactWord) => {
  if (filterBox) {
    deleteNonExactListings(exactWord);
  }
});
