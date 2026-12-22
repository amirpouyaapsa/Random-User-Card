console.log("تست برای برنامه کارت های رندوم")
console.log("فایل جاوااسکریپت با موفقیت به HTML وصل شد.")

//============================================================= دریافت و پردازش داده ها
const loadBtn = document.querySelector("#load-btn");
const statusEl = document.querySelector("#status");
const summaryEl = document.querySelector("#summary");
const usersEl = document.querySelector("#users");

const API_URL = "https://randomuser.me/api/?results=8";

let allUsers = [];

async function loadUsers() {
    try {
        statusEl.textContent = "در حال بارگذاری...";
        statusEl.className = "status status--loading";
        showSkeletons();
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error("خطا در دریافت کاربران");
        }
        const data = await response.json();
        statusEl.textContent = "";
        allUsers = [];
        for (const raw of data.results) {
            allUsers.push(toUser(raw));
        }
        showUsers(allUsers);
        console.log(allUsers)
    }
    catch (error) {
        statusEl.textContent = "اتصال برقرار نشد. اینترنت را بررسی کنید و دوباره امتحان کنید.";
        statusEl.className = "status status--error";
        console.log(error);
    }
}

loadBtn.addEventListener("click", loadUsers);

function toUser(raw) {
    return {
        name: raw.name.first + " " + raw.name.last,
        country: raw.location.country,
        age: raw.dob.age,
        email: raw.email,
        photo: raw.picture.large,
        gender: raw.gender
    };
}

function renderUser(user) {
    const card = document.createElement("article");
    card.className = "card";

    const avatar = document.createElement("img");
    avatar.className = "card__avatar";
    avatar.src = user.photo;
    avatar.alt = "عکس پروفایل " + user.name;

    const name = document.createElement("h2");
    name.className = "card__name";
    name.textContent = user.name;

    const country = document.createElement("p");
    country.className = "card__country";
    country.textContent = user.country;

    const badge = document.createElement("span");
    badge.className = "card__badge";
    badge.textContent = user.age + " ساله";

    const email = document.createElement("p");
    email.className = "card__email";
    email.textContent = user.email;
    email.dir = "ltr";

    card.append(avatar, name, country, badge, email);
    return card;
}

function showUsers(list) {
    usersEl.textContent = "";
    summaryEl.textContent = list.length.toLocaleString("fa-IR") + " " + "کاربر نمایش داده شده";
    if (list.length === 0) {
        statusEl.textContent = "کاربری پیدا نشد";
        statusEl.className = "status status--empty";
        return;
    }
    statusEl.textContent = "";
    for (const user of list) {
        const card = renderUser(user);
        usersEl.append(card);
    }
}

function showSkeletons() {
    usersEl.textContent = "";
    for (let i = 0; i < 8; i++) {
        const card = document.createElement("article");
        card.className = "card";

        const avatar = document.createElement("div");
        avatar.className = "card__avatar";

        const name = document.createElement("h2");
        name.className = "card__name";

        const country = document.createElement("p");
        country.className = "card__country";

        card.append(avatar, name, country);
        usersEl.append(card);
    }
}
showSkeletons();

//=========================================================================== فیلترها
const filterAllBtn = document.querySelector("#filter-all");
const filterFemaleBtn = document.querySelector("#filter-female");
const filterMaleBtn = document.querySelector("#filter-male");
const filterBtns = document.querySelectorAll(".filter-btn");

filterAllBtn.addEventListener("click", () => {
    for (const btn of filterBtns) {
        btn.classList.remove("active");
    }
    filterAllBtn.classList.add("active");
    showUsers(allUsers);
});

filterFemaleBtn.addEventListener("click", () => {
    for (const btn of filterBtns) {
        btn.classList.remove("active");
    }
    filterFemaleBtn.classList.add("active");
    const filteredUsers = [];
    for (const user of allUsers) {
        if (user.gender === "female") {
            filteredUsers.push(user);
        }
    }
    showUsers(filteredUsers);
});

filterMaleBtn.addEventListener("click", () => {
    for (const btn of filterBtns) {
        btn.classList.remove("active");
    }
    filterMaleBtn.classList.add("active");
    const filteredUsers = [];
    for (const user of allUsers) {
        if (user.gender === "male") {
            filteredUsers.push(user);
        }
    }
    showUsers(filteredUsers);
});

