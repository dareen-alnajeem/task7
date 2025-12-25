// جلب قائمة المستخدمين لملء الـ select
async function fetchUsers() {
    const res = await fetch('https://dummyjson.com/users');
    const data = await res.json();
    return data.users;
}

function populateUsersSelect(users) {
    const select = document.getElementById('userId');
    users.forEach(u => {
        const option = document.createElement('option');
        option.value = u.id;
        option.textContent = `${u.firstName} ${u.lastName}`;
        select.appendChild(option);
    });
}

// إرسال النموذج
async function handleFormSubmit(event) {
    event.preventDefault();

    const title = document.getElementById('title').value;
    const body = document.getElementById('body').value;
    const userId = document.getElementById('userId').value;

    try {
        const res = await fetch('https://dummyjson.com/posts/add', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title, body, userId })
        });

        const data = await res.json();
        console.log('Response:', data);

        // إعادة التوجيه إلى صفحة المنشورات
        window.location.href = 'posts.html';
    } catch (err) {
        console.error('خطأ في الإرسال:', err);
    }
}

// تشغيل الصفحة
async function initAddPostPage() {
    try {
        const users = await fetchUsers();
        populateUsersSelect(users);

        const form = document.getElementById('add-post-form');
        form.addEventListener('submit', handleFormSubmit);
    } catch (err) {
        console.error('خطأ في تحميل المستخدمين:', err);
    }
}

document.addEventListener('DOMContentLoaded', initAddPostPage);