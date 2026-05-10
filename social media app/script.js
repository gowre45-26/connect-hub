let posts = JSON.parse(localStorage.getItem("posts")) || [];

/* Load Page */
document.addEventListener("DOMContentLoaded", () => {

    document.getElementById("postBtn")
        .addEventListener("click", addPost);

    document.getElementById("searchBar")
        .addEventListener("input", searchPosts);

    displayPosts();
});

/* Display Posts */
function displayPosts(filteredPosts = posts) {

    const postDiv = document.getElementById("posts");

    postDiv.innerHTML = "";

    document.getElementById("totalPosts").innerText =
        filteredPosts.length;

    filteredPosts.forEach((post, index) => {

        const div = document.createElement("div");

        div.classList.add("post");

        div.innerHTML = `
            <h4>${post.user}</h4>

            <p>${post.text}</p>

            <small>${post.time}</small>

            <div class="actions">

                <button onclick="likePost(${index})">
                    ❤️ ${post.likes}
                </button>

                <button onclick="deletePost(${index})">
                    Delete
                </button>

            </div>
        `;

        postDiv.appendChild(div);
    });
}

/* Add Post */
function addPost() {

    const input =
        document.getElementById("postInput");

    const username =
        document.getElementById("username");

    const message =
        document.getElementById("message");

    if (
        input.value.trim() === "" ||
        username.value.trim() === ""
    ) {

        message.style.color = "red";

        message.innerText =
            "Enter name and post!";

        return;
    }

    const time =
        new Date().toLocaleString();

    posts.unshift({
        text: input.value,
        likes: 0,
        user: username.value,
        time: time
    });

    localStorage.setItem(
        "posts",
        JSON.stringify(posts)
    );

    input.value = "";
    username.value = "";

    message.style.color = "green";

    message.innerText =
        "✅ Post submitted successfully!";

    setTimeout(() => {
        message.innerText = "";
    }, 2000);

    displayPosts();
}

/* Like Post */
function likePost(index) {

    posts[index].likes++;

    localStorage.setItem(
        "posts",
        JSON.stringify(posts)
    );

    displayPosts();
}

/* Delete Post */
function deletePost(index) {

    posts.splice(index, 1);

    localStorage.setItem(
        "posts",
        JSON.stringify(posts)
    );

    displayPosts();
}

/* 🔥 Search Posts */
function searchPosts() {

    const searchText =
        document.getElementById("searchBar")
        .value
        .toLowerCase();

    const filteredPosts = posts.filter(post =>
        post.text.toLowerCase().includes(searchText) ||
        post.user.toLowerCase().includes(searchText)
    );

    displayPosts(filteredPosts);
}