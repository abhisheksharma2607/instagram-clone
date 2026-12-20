
/* =====================================
   INSTAGRAM CLONE
   Complete JavaScript - Version 3.1
===================================== */

// 1. USER DATA

const users = [
    { name: "rahul", img: 11 },
    { name: "priya", img: 47 },
    { name: "rohit", img: 13 },
    { name: "ananya", img: 44 },
    { name: "vikas", img: 14 },
    { name: "neha", img: 45 }
];

// 2. STORIES

const storiesContainer = document.getElementById("stories");

users.forEach(user => {
    storiesContainer.innerHTML += `
        <div class="story">
            <img src="https://i.pravatar.cc/100?img=${user.img}">
            <p>${user.name}</p>
        </div>
    `;
});

// 3. DEFAULT POSTS

const defaultPosts = [
    {
        id: 1,
        username: "rahul",
        img: 11,
        location: "New Delhi, India",
        photo: "photo-1500530855697-b586d89ba3ee",
        likes: 1245,
        liked: false,
        saved: false,
        caption: "Exploring the beauty of nature 🌿",
        comments: []
    },
    {
        id: 2,
        username: "priya",
        img: 47,
        location: "Manali, India",
        photo: "photo-1464822759023-fed622ff2c3b",
        likes: 892,
        liked: false,
        saved: false,
        caption: "Mountains are calling! 🏔️",
        comments: []
    },
    {
        id: 3,
        username: "rohit",
        img: 13,
        location: "Mumbai, India",
        photo: "photo-1519608487953-e999c86e7455",
        likes: 2100,
        liked: false,
        saved: false,
        caption: "Chasing beautiful sunsets 🌅",
        comments: []
    }
];

// 4. LOCAL STORAGE

const STORAGE_KEY = "instagram_posts";

function loadPosts() {
    try {
        const savedData = localStorage.getItem(STORAGE_KEY);

        if (!savedData) {
            return defaultPosts.map(post => ({ ...post, comments: [] }));
        }

        const data = JSON.parse(savedData);

        if (!Array.isArray(data)) {
            throw new Error("Invalid saved post data");
        }

        return data.map(post => ({
            ...post,
            liked: Boolean(post.liked),
            saved: Boolean(post.saved),
            comments: Array.isArray(post.comments)
                ? post.comments
                : []
        }));

    } catch (error) {
        console.error("Loading posts failed:", error);
        return defaultPosts.map(post => ({ ...post, comments: [] }));
    }
}

let posts = loadPosts();

function savePosts() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
        return true;
    } catch (error) {
        console.error("Saving posts failed:", error);
        alert("Storage is full. Please use a smaller image.");
        return false;
    }
}

// 5. HTML TEXT PROTECTION

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

// 6. RENDER POSTS

const container = document.getElementById("posts-container");

function renderPosts() {

    container.innerHTML = "";

    posts.forEach((post, index) => {

        const imageSource = post.photo.startsWith("data:")
            ? post.photo
            : `https://images.unsplash.com/${post.photo}?auto=format&fit=crop&w=800&q=85`;

        const commentsHTML = post.comments.map(comment => `
            <p class="comment-item">
                <strong>${escapeHTML(comment.username)}</strong>
                ${escapeHTML(comment.text)}
            </p>
        `).join("");

        container.innerHTML += `
            <article class="post" data-index="${index}">

                <div class="post-header">
                    <img src="https://i.pravatar.cc/100?img=${post.img}">

                    <div class="post-user">
                        ${escapeHTML(post.username)}
                        <small>${escapeHTML(post.location)}</small>
                    </div>
                </div>

                <img class="post-image"
                    src="${imageSource}"
                    alt="Instagram post">

                <div class="post-actions">

                    <i class="${post.liked ? "fa-solid liked" : "fa-regular"} fa-heart like-btn"></i>

                    <i class="fa-regular fa-comment comment-focus"></i>

                    <i class="fa-regular fa-paper-plane"></i>

                    <i class="${post.saved ? "fa-solid saved" : "fa-regular"} fa-bookmark save-btn"></i>

                </div>

                <p class="likes">
                    <strong>${post.likes.toLocaleString()} likes</strong>
                </p>

                <p class="caption">
                    <strong>${escapeHTML(post.username)}</strong>
                    ${escapeHTML(post.caption)}
                </p>

                <div class="comments-list">
                    ${commentsHTML}
                </div>

                <input class="comment-input"
                    data-index="${index}"
                    placeholder="Add a comment...">

            </article>
        `;
    });
}

// 7. LIKE FUNCTION

function toggleLike(index) {

    const post = posts[index];

    post.liked = !post.liked;
    post.likes += post.liked ? 1 : -1;

    savePosts();
    renderPosts();
}

// 8. POST INTERACTIONS

container.addEventListener("click", event => {

    const likeButton = event.target.closest(".like-btn");

    if (likeButton) {
        const index = Number(
            likeButton.closest(".post").dataset.index
        );

        toggleLike(index);
        return;
    }

    const saveButton = event.target.closest(".save-btn");

    if (saveButton) {
        const index = Number(
            saveButton.closest(".post").dataset.index
        );

        posts[index].saved = !posts[index].saved;

        savePosts();
        renderPosts();
        return;
    }

    const commentButton = event.target.closest(".comment-focus");

    if (commentButton) {
        commentButton.closest(".post")
            .querySelector(".comment-input").focus();
    }
});

// 9. DOUBLE CLICK TO LIKE

container.addEventListener("dblclick", event => {

    if (event.target.classList.contains("post-image")) {

        const index = Number(
            event.target.closest(".post").dataset.index
        );

        if (!posts[index].liked) {
            toggleLike(index);
        }
    }
});

// 10. ADD COMMENTS

container.addEventListener("keydown", event => {

    if (
        event.target.classList.contains("comment-input") &&
        event.key === "Enter"
    ) {

        const input = event.target;
        const index = Number(input.dataset.index);
        const comment = input.value.trim();

        if (!comment) return;

        posts[index].comments.push({
            username: "your_username",
            text: comment
        });

        savePosts();
        renderPosts();
    }
});

// 11. CREATE POST

const modal = document.getElementById("post-modal");
const openCreate = document.getElementById("open-create");
const closeModal = document.getElementById("close-modal");
const imageUpload = document.getElementById("image-upload");
const imagePreview = document.getElementById("image-preview");
const captionInput = document.getElementById("post-caption");
const publishPost = document.getElementById("publish-post");

let uploadedImage = "";

openCreate.addEventListener("click", () => {
    modal.style.display = "flex";
});

closeModal.addEventListener("click", () => {
    modal.style.display = "none";
});

imageUpload.addEventListener("change", () => {

    const file = imageUpload.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Select a valid image.");
        imageUpload.value = "";
        return;
    }

    if (file.size > 700 * 1024) {
        alert("Choose an image smaller than 700 KB.");
        imageUpload.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = event => {
        uploadedImage = event.target.result;
        imagePreview.src = uploadedImage;
        imagePreview.style.display = "block";
    };

    reader.readAsDataURL(file);
});

publishPost.addEventListener("click", () => {

    if (!uploadedImage) {
        alert("Please select an image.");
        return;
    }

    const newPost = {
        id: Date.now(),
        username: "your_username",
        img: 12,
        location: "India",
        photo: uploadedImage,
        likes: 0,
        liked: false,
        saved: false,
        caption: captionInput.value.trim(),
        comments: []
    };

    posts.unshift(newPost);

    if (!savePosts()) {
        posts.shift();
        return;
    }

    renderPosts();

    modal.style.display = "none";
    imageUpload.value = "";
    captionInput.value = "";
    imagePreview.style.display = "none";
    uploadedImage = "";
});

// 12. SUGGESTIONS

const suggestions = document.getElementById("suggestions");

users.slice(0, 5).forEach(user => {

    suggestions.innerHTML += `
        <div class="suggestion">
            <img src="https://i.pravatar.cc/100?img=${user.img}">
            <div>
                <strong>${user.name}</strong>
            </div>
            <button>Follow</button>
        </div>
    `;
});

// 13. INITIALIZE APP

renderPosts();

console.log("Instagram Clone initialized successfully!");
console.log("Posts loaded:", posts.length);

/* =====================================
   PHASE 4 - PROFILE PAGE
===================================== */

const profileView = document.getElementById("profile-view");
const feedView = document.querySelector(".feed");
const rightPanel = document.querySelector(".right-panel");

const profileLink = document.getElementById("profile-link");
const profileGrid = document.getElementById("profile-grid");

const profileImage = document.getElementById("profile-image");
const profileImageUpload = document.getElementById("profile-image-upload");

const profileBioText = document.getElementById("profile-bio-text");
const profileName = document.getElementById("profile-name");

const profilePostCount = document.getElementById("profile-post-count");
const followerCount = document.getElementById("profile-follower-count");
const followingCount = document.getElementById("profile-following-count");

let profileData;

try {
    profileData = JSON.parse(
        localStorage.getItem("instagram_profile")
    ) || {};
} catch {
    profileData = {};
}

// Restore profile information
profileBioText.textContent =
    profileData.bio || "Creative mind. Developer. Storyteller. ✨";

profileName.textContent =
    profileData.name || "Abhishek Sharma";

if (profileData.image) {
    profileImage.src = profileData.image;
}

// Save profile information
function saveProfile() {
    try {
        localStorage.setItem(
            "instagram_profile",
            JSON.stringify(profileData)
        );
        return true;
    } catch (error) {
        console.error("Profile storage error:", error);
        alert("Profile storage is full.");
        return false;
    }
}

// Navigate to profile
profileLink.addEventListener("click", event => {
    event.preventDefault();

    feedView.style.display = "none";
    rightPanel.style.display = "none";
    profileView.style.display = "block";

    renderProfile();
});

// Navigate back to home
const homeLink = document.getElementById("home-link");

if (homeLink) {
    homeLink.addEventListener("click", event => {
        event.preventDefault();

        profileView.style.display = "none";
        feedView.style.display = "block";
        rightPanel.style.display = "";

        renderPosts();
    });
}

// Render profile posts
let showingSavedPosts = false;

function renderProfile() {

    const ownPosts = posts.filter(
        post => post.username === "your_username"
    );

    profilePostCount.textContent = ownPosts.length;

    followerCount.textContent =
        profileData.followers ?? 125;

    followingCount.textContent =
        profileData.following ?? 180;

    const displayedPosts = showingSavedPosts
        ? posts.filter(post => post.saved)
        : ownPosts;

    if (displayedPosts.length === 0) {

        profileGrid.innerHTML = `
            <div class="empty-profile">
                <h2>${showingSavedPosts ? "No Saved Posts" : "No Posts Yet"}</h2>
                <p>${showingSavedPosts
                    ? "Posts you bookmark will appear here."
                    : "Share your first photo with the world."}</p>
            </div>
        `;

        return;
    }

    profileGrid.innerHTML = displayedPosts.map(post => {

        const imageSource = post.photo.startsWith("data:")
            ? post.photo
            : `https://images.unsplash.com/${post.photo}?auto=format&fit=crop&w=500&q=80`;

        return `
            <img
                src="${imageSource}"
                alt="Profile post"
            >
        `;
    }).join("");
}

// Edit profile
document.getElementById("edit-profile-btn")
    .addEventListener("click", () => {

        const newName = prompt(
            "Enter your display name:",
            profileName.textContent
        );

        if (newName === null) return;

        const newBio = prompt(
            "Enter your bio:",
            profileBioText.textContent
        );

        if (newBio === null) return;

        profileData.name = newName.trim();
        profileData.bio = newBio.trim();

        profileName.textContent = profileData.name;
        profileBioText.textContent = profileData.bio;

        if (saveProfile()) {
            alert("Profile updated successfully!");
        }
    });

// Change profile photo
document.getElementById("change-photo-btn")
    .addEventListener("click", () => {
        profileImageUpload.click();
    });

profileImage.addEventListener("click", () => {
    profileImageUpload.click();
});

profileImageUpload.addEventListener("change", () => {

    const file = profileImageUpload.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please select an image.");
        return;
    }

    if (file.size > 500 * 1024) {
        alert("Choose an image smaller than 500 KB.");
        profileImageUpload.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = event => {

        const previousImage = profileData.image;

        profileData.image = event.target.result;

        if (saveProfile()) {
            profileImage.src = profileData.image;
        } else {
            profileData.image = previousImage;
        }

        profileImageUpload.value = "";
    };

    reader.readAsDataURL(file);
});

// Posts and Saved tabs
const profileTabs = document.querySelectorAll(".profile-tabs span");

profileTabs[0].addEventListener("click", () => {
    showingSavedPosts = false;
    profileTabs[0].classList.add("active");
    profileTabs[1].classList.remove("active");
    renderProfile();
});

profileTabs[1].addEventListener("click", () => {
    showingSavedPosts = true;
    profileTabs[1].classList.add("active");
    profileTabs[0].classList.remove("active");
    renderProfile();
});

console.log("Profile module initialized!");
