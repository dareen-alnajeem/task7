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

// جلب المستخدمين
async function fetchUsers() {
    const res = await fetch('https://dummyjson.com/users');
    const data = await res.json();
    return data.users;
}

// ملء قائمة المستخدمين
function populateUsersSelect(users, currentUserId) {
    const select = document.getElementById('userId');
    users.forEach(u => {
        const option = document.createElement('option');
        option.value = u.id;
        option.textContent = `${u.firstName} ${u.lastName}`;
        if (u.id === currentUserId) option.selected = true;
        select.appendChild(option);
    });
}

// ملء النموذج بالبيانات الحالية
function fillForm(post) {
    document.getElementById('title').value = post.title;
    document.getElementById('body').value = post.body;
}

// إرسال النموذج
async function handleFormSubmit(event, postId) {
    event.preventDefault();

    const title = document.getElementById('title').value;
    const body = document.getElementById('body').value;
    const userId = document.getElementById('userId').value;

    try {
        const res = await fetch(`https://dummyjson.com/posts/${postId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title, body, userId })
        });

        const data = await res.json();
        console.log('Response:', data);

        // إعادة التوجيه إلى صفحة تفاصيل المنشور
        window.location.href = `post.html?id=${postId}`;
    } catch (err) {
        console.error('خطأ في التعديل:', err);
    }
}

// تشغيل الصفحة
async function initEditPostPage() {
    const postId = getPostIdFromUrl();
    if (!postId) {
        alert('لم يتم تحديد منشور.');
        return;
    }

    try {
        const [post, users] = await Promise.all([fetchPost(postId), fetchUsers()]);
        fillForm(post);
        populateUsersSelect(users, post.userId);

        const form = document.getElementById('edit-post-form');
        form.addEventListener('submit', (e) => handleFormSubmit(e, postId));
    } catch (err) {
        console.error('خطأ في تحميل البيانات:', err);
    }
}

document.addEventListener('DOMContentLoaded', initEditPostPage);