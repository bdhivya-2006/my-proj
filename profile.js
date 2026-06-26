let uploadPic = document.getElementById("uploadPic");
let profileImage = document.getElementById("profileImage");
let saveBtn = document.querySelector("button");

let isEditing = false;

uploadPic.addEventListener("change", function () {
    let file = uploadPic.files[0];

    if (file) {
        let reader = new FileReader();

        reader.onload = function (e) {
            profileImage.src = e.target.result;
        };

        reader.readAsDataURL(file);
    }
});

function saveProfile() {
    let name = document.getElementById("name");
    let email = document.getElementById("email");
    let phone = document.getElementById("phone");

    if (!isEditing) {
        // Save and lock
        name.disabled = true;
        email.disabled = true;
        phone.disabled = true;

        saveBtn.innerText = "Edit Profile";
        isEditing = true;

    } else {
        // Enable editing
        name.disabled = false;
        email.disabled = false;
        phone.disabled = false;

        saveBtn.innerText = "Save Changes";
        isEditing = false;
    }
}