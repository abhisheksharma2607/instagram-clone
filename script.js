
const users = [
    {name: "rahul", img: 11},
    {name: "priya", img: 47},
    {name: "rohit", img: 13},
    {name: "ananya", img: 44},
    {name: "vikas", img: 14},
    {name: "neha", img: 45}
];

// Stories
const stories = document.getElementById("stories");

users.forEach(user => {
    stories.innerHTML += `
        <div class="story">
            <img src="https://i.pravatar.cc/100?img=${user.img}">
            <p>${user.name}</p>
        </div>
    `;
});

// Sample posts
const posts = [
    {
        username: "rahul",
        img: 11,
        location: "New Delhi, India",
        photo: "photo-1500530855697-b586d89ba3ee",
        likes: 1245,
        caption: "Exploring the beauty of nature 🌿"
    },
    {
        username: "priya",
        img: 47,
        location: "Manali, India",
        photo: "photo-1464822759023-fed622ff2c3b",
        likes: 892,
        caption: "Mountains are calling! 🏔️"
    },
    {
        username: "rohit",
        img: 13,
        location: "Mumbai, India",
        photo: "photo-1519608487953-e999c86e7455",
        likes: 2100,
        caption: "Chasing beautiful sunsets 🌅"
    }
];

const container = document.getElementById("posts-container");

posts.forEach((post, index) => {
    container.innerHTML += `
        <article class="post">

            <div class="post-header">
                <img src="https://i.pravatar.cc/100?img=${post.img}">
                <div class="post-user">
                    ${post.username}
                    <small>${post.location}</small>
                </div>
                <i class="fa-solid fa-ellipsis"></i>
            </div>

            <img class="post-image"
            src="https://images.unsplash.com/${post.photo}?auto=format&fit=crop&w=800&q=85">

            <div class="post-actions">
                <i class="fa-regular fa-heart like-btn"
                data-index="${index}"></i>

                <i class="fa-regular fa-comment"></i>
                <i class="fa-regular fa-paper-plane"></i>
                <i class="fa-regular fa-bookmark save"></i>
            </div>

            <p class="likes" id="likes-${index}">
                <strong>${post.likes.toLocaleString()} likes</strong>
            </p>

            <p class="caption">
                <strong>${post.username}</strong>
                ${post.caption}
            </p>

            <p class="comments">View all comments</p>

            <input class="comment-input"
            placeholder="Add a comment...">

        </article>
    `;
});

// Like functionality
document.addEventListener("click", function(e) {

    if(e.target.classList.contains("like-btn")) {

        const index = e.target.dataset.index;
        const post = posts[index];

        const liked = e.target.classList.toggle("liked");

        e.target.classList.toggle("fa-regular", !liked);
        e.target.classList.toggle("fa-solid", liked);

        post.likes += liked ? 1 : -1;

        document.getElementById(`likes-${index}`).innerHTML =
            `<strong>${post.likes.toLocaleString()} likes</strong>`;
    }

});

// Suggestions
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
        alert("Please select a valid image.");
        return;
    }

    if (file.size > 2 * 1024 * 1024) {
        alert("Image must be smaller than 2 MB.");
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

    const caption = captionInput.value.trim();

    if (!uploadedImage) {
        alert("Please select an image first.");
        return;
    }

    const newPost = {
        username: "your_username",
        img: 12,
        location: "India",
        photo: uploadedImage,
        likes: 0,
        caption: caption
    };

    posts.unshift(newPost);

    renderPosts();

    modal.style.display = "none";
    imageUpload.value = "";
    captionInput.value = "";
    imagePreview.style.display = "none";
    uploadedImage = "";
});

function renderPosts() {

    container.innerHTML = "";

    posts.forEach((post, index) => {

        const imageSource = post.photo.startsWith("data:")
            ? post.photo
            : `https://images.unsplash.com/${post.photo}?auto=format&fit=crop&w=800&q=85`;

        container.innerHTML += `
            <article class="post">

                <div class="post-header">
                    <img src="https://i.pravatar.cc/100?img=${post.img}">
                    <div class="post-user">
                        ${post.username}
                        <small>${post.location}</small>
                    </div>
                </div>

                <img class="post-image" src="${imageSource}">

                <div class="post-actions">
                    <i class="fa-regular fa-heart like-btn"
                    data-index="${index}"></i>
                    <i class="fa-regular fa-comment"></i>
                    <i class="fa-regular fa-paper-plane"></i>
                    <i class="fa-regular fa-bookmark save"></i>
                </div>

                <p class="likes" id="likes-${index}">
                    <strong>${post.likes.toLocaleString()} likes</strong>
                </p>

                <p class="caption">
                    <strong>${post.username}</strong>
                    ${post.caption}
                </p>

                <p class="comments">View all comments</p>

                <input class="comment-input"
                placeholder="Add a comment...">

            </article>
        `;
    });
}
