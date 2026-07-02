import { appendItemToDom } from "./main.js";

const getComments = async () => {
    try {
        const response = await fetch("http://localhost:3000/comments", {
            method: "GET"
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


const renderComments = async () => {
    const comments = await getComments();
    comments.forEach(comment => {
        appendCommentToDom(comment);
    });
}

const appendCommentToDom = (comment) => {
    const commentItemList = document.createElement("div");
    commentItemList.classList = "post-list-item";

    const commentBody = document.createElement("p");
    commentBody.textContent = comment.body;

    const commentPostId = document.createElement("p");
    commentPostId.textContent = `Post ID: ${comment.postId}`;

    commentItemList.appendChild(commentPostId);
    commentItemList.appendChild(commentBody);
    document.querySelector(".comment-list").appendChild(commentItemList);
}

renderComments();