// قراءة ID من الرابط
function getPostIdFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return params.get('id');
}

// جلب تفاصيل المنشور
async function fetchPost(id) {
    const res = await fetch(`https://dummyjson.com/posts/${id}`);
    return res.json();
}

// جلب المستخدمين وبناء قاموس userId → اسم
async function fetchUsersMap() {
    const res = await fetch('https://dummyjson.com/users');
    const data = await res.json();
    const map = {};
    data.users.forEach(u => {
        map[u.id] = `${u.firstName} ${u.lastName}`;
    });
    return map;
}

// جلب التعليقات
async function fetchComments(id) {
    const res = await fetch(`https://dummyjson.com/posts/${id}/comments`);
    const data = await res.json();
    return data.comments;
}

// عرض تفاصيل المنشور
function renderPost(post, usersMap) {
    const container = document.getElementById('post-container');
    container.innerHTML = `
    <h2 class="post-title">${post.title}</h2>
    <p class="post-body">${post.body}</p>
    <div class="post-meta">👍 ${post.reactions} | ✍️ ${usersMap[post.userId] || 'مجهول'}</div>
    <div class="tags">
    ${post.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
    </div>
    `;
}

// عرض التعليقات
function renderComments(comments) {
    const container = document.getElementById('comments-container');
    container.innerHTML = '<h3>التعليقات:</h3>';
    comments.forEach(c => {
        const div = document.createElement('div');
        div.className = 'comment';
        div.innerHTML = `<strong>user ${c.user.username}:</strong> ${c.body}`;
        container.appendChild(div);
    });
}

// حذف المنشور
async function deletePost(id) {
    try {
        const res = await fetch(`https://dummyjson.com/posts/${id}`, { method: 'DELETE' });
        const data = await res.json();
        console.log('Delete Response:', data);
        window.location.href = 'posts.html';
    } catch (err) {
        console.error('خطأ في الحذف:', err);
    }
}

// تشغيل الصفحة
async function initPostPage() {
    const status = document.getElementById('status');
    const postId = getPostIdFromUrl();
    if (!postId) {
        status.textContent = 'لم يتم تحديد منشور.';
        return;
    }

    try {
        status.textContent = 'جاري تحميل التفاصيل...';
        const [post, usersMap, comments] = await Promise.all([
            fetchPost(postId),
            fetchUsersMap(),
            fetchComments(postId)
        ]);
        renderPost(post, usersMap);
        renderComments(comments);
        status.textContent = '';

        // زر تعديل
        document.getElementById('edit-btn').onclick = () => {
            window.location.href = `edit-post.html?id=${postId}`;
        };

        // زر حذف
        document.getElementById('delete-btn').onclick = () => {
            deletePost(postId);
        };

    } catch (err) {
        status.textContent = 'حدث خطأ أثناء تحميل البيانات.';
        console.error(err);
    }
}

document.addEventListener('DOMContentLoaded', initPostPage);