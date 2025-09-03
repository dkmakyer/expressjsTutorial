const output = document.querySelector("#output");
const button = document.querySelector("#get-posts-btn");

async function showPosts() {
    try{
        const res = await fetch("http://localhost:8000/api/posts");
        if(!res.ok){
            throw new Error("failed to fetch post");
        }
        const posts = await res.json();
        output.innerHTML = '';

        posts.forEach((post) => {
            const postElement = document.createElement("div");
            postElement.textContent = post.title;
            output.appendChild(postElement);
        });
    }catch(error){
        console.log("Error fetching post :", error);
    }
}

button.addEventListener("click", showPosts);  