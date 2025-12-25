// جلب المنشورات من API
async function fetchPosts() {
    const res = await fetch('https://dummyjson.com/posts');
    const data = await res.json();
    return data.posts;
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

// ربط اسم المستخدم مع المنشور (Mapping)
function attachUserNamesToPosts(posts, usersMap) {
    return posts.map(post => ({
        ...post,
        userName: usersMap[post.userId] || 'مجهول'
    }));
}

// عرض المنشورات كبطاقات
function renderPosts(posts) {
    const container = document.querySelector(".posts-container");
    container.innerHTML = '';
    posts.forEach(post => {
        const card = document.createElement('div');
        card.className = 'post-card';
        const shortBody = post.body.length > 120 ? `${post.body.slice(0, 120)}...` : post.body;
        card.innerHTML = `
        <h3 class="post-title">${post.title}</h3>
        <p class="post-body">${shortBody}</p>
        <div class="post-meta">
        <span class="post-reactions">👍 ${post.reactions}</span>
        <span class="post-author">✍️ ${post.userName}</span>
        </div>
        <a class="post-details" href="post.html?id=${post.id}">عرض التفاصيل</a>
    `;
        container.appendChild(card);
    });
}

// تشغيل الصفحة
async function initPostsPage() {
    const status = document.getElementById('status');
    try {
        status.textContent = 'جاري تحميل المنشورات...';
        const [posts, usersMap] = await Promise.all([fetchPosts(), fetchUsersMap()]);
        const enrichedPosts = attachUserNamesToPosts(posts, usersMap);
        renderPosts(enrichedPosts);
        status.textContent = '';
    } catch {
        status.textContent = 'حدث خطأ أثناء تحميل البيانات. حاول مرة أخرى لاحقاً.';
    }
}

document.addEventListener('DOMContentLoaded', initPostsPage);