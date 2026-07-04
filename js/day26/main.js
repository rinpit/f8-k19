/**
 * Đây là bài nền cho cho GET POST
 */
const getPost = async () => {
    try {
        const response = await fetch("http://localhost:3000/posts", {
            method: "GET",
        });
        if (response.ok) {
            const data = await response.json();
            console.log(data);
            return data;
        } else {
            console.error("Lấy dữ liệu thất bại. Status:", response.status);
        }
    } catch (error) {
        console.error("Lỗi kết nối API:", error);
    }
}


const createPost = async (post) => {
    try {
        const response = await fetch("http://localhost:3000/posts", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(post)
        });
        // Kiểm tra status code (response.ok true khi status nằm trong khoảng 200-299)
        if (response.ok && response.status === 201) {
            console.log("Tạo mới thành công!");
            const data = await response.json();
            console.log("Dữ liệu trả về:", data);
            return data; // 👈 QUAN TRỌNG: Trả dữ liệu vừa tạo (có kèm ID từ server) về nơi gọi hàm
        } else {
            console.error("Tạo mới thất bại. Status:", response.status);
            return null; // 👈 Trả về null nếu tạo mới thất bại
        }
    } catch (error) {
        console.error("Lỗi kết nối API:", error);
        return null; // 👈 Trả về null nếu có lỗi kết nối
    }
}


const addPostButton = document.querySelector("#add-post");

addPostButton.addEventListener("click", async () => {
    const postTitleInput = document.querySelector("#post-title");
    const postAuthorInput = document.querySelector("#post-author");
    const postTitle = postTitleInput.value.trim();
    const postAuthor = postAuthorInput.value.trim();
    if (postTitle && postAuthor) {
        // 👈 Sử dụng await để đợi thêm vào database xong xuôi
        const newPost = await createPost({ title: postTitle, author: postAuthor });
        // 👈 Nếu tạo thành công (newPost khác null), lập tức chèn vào giao diện
        if (newPost) {
            appendPostToDom(newPost); // 👈 Thêm bài viết mới vào DOM ngay lập tức
        }

        postTitleInput.value = "";
        postAuthorInput.value = "";
        postTitleInput.focus();
    }
})




const postList = document.querySelector(".post-list");



const appendPostToDom = (post) => {
    const postListItem = document.createElement("div");
    postListItem.classList = "list-item";



    const titleE = document.createElement("h4");
    const authorE = document.createElement("p");
    const idE = document.createElement("i")

    titleE.textContent = `Title: ${post.title}`;
    authorE.textContent = `Author: ${post.author}`;
    idE.textContent = `ID: ${post.id}`;

    postListItem.appendChild(idE);
    postListItem.appendChild(titleE);
    postListItem.appendChild(authorE);

    postList.appendChild(postListItem);
}

const renderPosts = async () => {
    try {
        const posts = await getPost();
        postList.innerHTML = ""; // 👈 Thêm dòng này để xóa danh sách cũ trước khi render lại
        posts.forEach(post => {
            appendPostToDom(post);
        });
    } catch (error) {
        console.error("Lỗi khi render bài viết:", error);
    }
}

renderPosts();

export { appendPostToDom };
