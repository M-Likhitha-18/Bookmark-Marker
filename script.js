const bookmarkForm = document.getElementById("bookmarkForm");
const siteNameInput = document.getElementById("siteNameInput");
const siteUrlInput = document.getElementById("siteUrlInput");
const siteNameErrMsg = document.getElementById("siteNameErrMsg");
const siteUrlErrMsg = document.getElementById("siteUrlErrMsg");
const bookmarksList = document.getElementById("bookmarksList");

// Validate Form Inputs
function validateInputs() {
    let isValid = true;

    // Validate Site Name
    if (siteNameInput.value.trim() === "") {
        siteNameErrMsg.textContent = "Required*";
        isValid = false;
    } else {
        siteNameErrMsg.textContent = "";
    }

    // Validate Site URL
    if (siteUrlInput.value.trim() === "") {
        siteUrlErrMsg.textContent = "Required*";
        isValid = false;
    } else {
        siteUrlErrMsg.textContent = "";
    }

    return isValid;
}

// Add Bookmark to List
function addBookmark(siteName, siteURL) {
    const listItem = document.createElement("li");
    listItem.classList.add("list-group-item");

    const anchorTag = document.createElement("a");
    anchorTag.href = siteURL;
    anchorTag.target = "_blank"; // Open link in new tab
    anchorTag.textContent = `${siteName} (${siteURL})`;

    listItem.appendChild(anchorTag);

    bookmarksList.appendChild(listItem);
}

// Handle Form Submission
bookmarkForm.addEventListener("submit", function(event) {
    event.preventDefault(); // Prevent default form submission behavior

    if (validateInputs()) {
        addBookmark(siteNameInput.value, siteUrlInput.value);

        // Clear inputs after adding bookmark
        siteNameInput.value = "";
        siteUrlInput.value = "";

        // Clear error messages after successful submission
        validateInputs();
    }
});