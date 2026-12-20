
/* =================================
   INSTAGRAM CLONE - PHASE 3
================================= */

// Sample posts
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

// Load posts from LocalStorage
let posts;

try {
    posts = JSON.parse(localStorage.getItem("instagram_posts"))
        || defaultPosts;
} catch {
    posts = defaultPosts;
}

posts = posts.map(post => ({
    ...post,
    liked: Boolean(post.liked),
    saved: Boolean(post.saved),
    comments: Array.isArray(post.comments) ? post.comments : []
}));

const container = document.getElementById("posts-container");

// Save posts
function savePosts() {
    try {
        localStorage.setItem("instagram_posts", JSON.stringify(posts));
    } catch (error) {
        alert("Storage is full. Try a smaller image.");
        console.error(error);
    }
}

// Escape user-generated text
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

// Render all posts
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

                    <i class="fa-solid fa-ellipsis"></i>
                </div>

                <img class="post-image"
                    src="${imageSource}"
                    alt="Post by ${escapeHTML(post.username)}">

                <div class="post-actions">

                    <i class="${post.liked ? "fa-solid liked" : "fa-regular"} fa-heart like-btn"
                    data-index="${index}"></i>

                    <i class="fa-regular fa-comment comment-focus"></i>

                    <i class="fa-regular fa-paper-plane"></i>

                    <i class="${post.saved ? "fa-solid saved" : "fa-regular"} fa-bookmark save-btn"
                    data-index="${index}"></i>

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

// Toggle Like
function toggleLike(index) {

    const post = posts[index];

    post.liked = !post.liked;
    post.likes += post.liked ? 1 : -1;

    savePosts();
    renderPosts();
}

// Like button click
container.addEventListener("click", function(event) {

    const likeButton = event.target.closest(".like-btn");

    if (likeButton) {
        toggleLike(Number(likeButton.dataset.index));
        return;
    }

    // Save / Unsave post
    const saveButton = event.target.closest(".save-btn");

    if (saveButton) {

        const index = Number(saveButton.dataset.index);

        posts[index].saved = !posts[index].saved;

        savePosts();
        renderPosts();
        return;
    }

    // Focus comment input
    if (event.target.closest(".comment-focus")) {
        const post = event.target.closest(".post");
        post.querySelector(".comment-input").focus();
    }
});

// Double click image to like
container.addEventListener("dblclick", function(event) {

    if (event.target.classList.contains("post-image")) {

        const postElement = event.target.closest(".post");
        const index = Number(postElement.dataset.index);

        if (!posts[index].liked) {
            toggleLike(index);
        }
    }
});

// Add comments using Enter
container.addEventListener("keydown", function(event) {

    if (
        event.target.classList.contains("comment-input") &&
        event.key === "Enter"
    ) {

        const input = event.target;
        const index = Number(input.dataset.index);
        const text = input.value.trim();

        if (!text) return;

        posts[index].comments.push({
            username: "your_username",
            text: text
        });

        savePosts();
        renderPosts();
    }
});

// Create Post functionality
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
        return;
    }

    if (file.size > 1 * 1024 * 1024) {
        alert("Choose an image smaller than 1 MB.");
        imageUpload.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = function(event) {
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

    savePosts();
    renderPosts();

    modal.style.display = "none";
    imageUpload.value = "";
    captionInput.value = "";
    imagePreview.style.display = "none";
    uploadedImage = "";
});

// Suggestions
const suggestions = document.getElementById("suggestions");

suggestions.innerHTML = "";

users.slice(0, 5).forEach(user => {

    suggestions.innerHTML += `
        <div class="suggestion">
            <img src="https://i.pravatar.cc/100?img=${user.img}">
            <div>
                <strong>${escapeHTML(user.name)}</strong>
            </div>
            <button>Follow</button>
        </div>
    `;
});

// Initial render
renderPosts();
