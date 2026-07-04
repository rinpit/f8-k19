import { appendPostToDom } from "./main.js";
/**
 * Đây là bài nâng cao của bài nền tảng GET POST
 * Có vận dụng cách sắp xếp dữ liêu mới nhất lên đầu danh sách bằng cách đảo mảng dữ liệu
 * Có vận dụng cách tạo element bình luận trước khi chèn vào DOM thay vì chèn trực tiếp
 * Có vận dụng cách xóa danh sách cũ trước khi render lại danh sách mới
 * Có vận dụng cách clone mảng dữ liệu gốc trước khi đảo mảng để tránh làm thay đổi mảng dữ liệu gốc
 * Có vận dụng cách đẩy bình luận vừa viết lên đầu danh sách ngay lập tức mà không cần đợi render lại từ API
 * Có vận dụng cách đặt con trỏ vào ô nhập nội dung bình luận sau khi thêm bình luận
 */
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


const createComment = async (comment) => {
    try {
        const response = await fetch("http://localhost:3000/comments", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(comment)
        });
        if (response.ok && response.status === 201) {
            console.log("Tạo mới thành công!");
            const data = await response.json();
            console.log("Dữ liệu trả về:", data);
            return data;
        } else {
            console.error("Tạo bình luận thất bại. Status:", response.status);
        }
    } catch (error) {
        console.error("Lỗi kết nối API:", error);
    }
}

const addCommentButton = document.querySelector("#add-comment");

addCommentButton.addEventListener("click", async () => {
    const commentBodyInput = document.querySelector("#comment-body");
    const commentPostIdInput = document.querySelector("#comment-post-id");
    const commentBody = commentBodyInput.value.trim();
    const commentPostId = commentPostIdInput.value.trim();

    // 1. Kiểm tra dữ liệu hợp lệ TRƯỚC
    if (!commentBody || !commentPostId) {
        alert("Vui lòng nhập đầy đủ thông tin!");
        return; // Dừng hàm luôn, không chạy code bên dưới
    }

    const newComment = await createComment({ body: commentBody, postId: commentPostId });

    if (newComment) {
        const newElement = createCommentElement(newComment);
        commentList.prepend(newElement); // 👈 Đẩy bình luận vừa viết lên ĐẦU danh sách ngay lập tức!
    }

    commentBodyInput.value = "";
    commentPostIdInput.value = "";
    commentBodyInput.focus(); // 👈 Đặt con trỏ vào ô nhập nội dung bình luận sau khi thêm
})

const commentList = document.querySelector(".comment-list");

const createCommentElement = (comment) => {
    const commentItemList = document.createElement("div");
    commentItemList.classList = "list-item";

    const commentBody = document.createElement("p");
    commentBody.textContent = `Comment: ${comment.body}`;

    const commentPostId = document.createElement("p");
    commentPostId.textContent = `Post ID: ${comment.postId}`;

    commentItemList.appendChild(commentPostId);
    commentItemList.appendChild(commentBody);

    return commentItemList; // 👈 Trả về element thay vì tự chèn trực tiếp
}

const renderComments = async () => {
    try {
        const comments = await getComments();
        commentList.innerHTML = ""; // Xóa danh sách bình luận hiện tại trước khi render lại
        // Dùng .reverse() để đảo mảng dữ liệu: bình luận mới nhận từ API sẽ lên đầu mảng
        const reversedComments = [...comments].reverse();
        // Nên clone mảng gốc bằng [...comments] trước khi reverse để tránh làm thay đổi mảng dữ liệu gốc

        // console.log("dao nguoc", reversedComments)
        reversedComments.forEach(comment => {
            // appendCommentToDom(comment);
            const elementItemComment = createCommentElement(comment);
            commentList.appendChild(elementItemComment); // 👈 Chèn element vào DOM
        });
    } catch (error) {
        console.error("Lỗi khi render bình luận:", error);
    }
}

renderComments();