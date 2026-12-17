console.log("تست برای برنامه کارت های رندوم")
console.log("فایل جاوااسکریپت با موفقیت به HTML وصل شد.")

const loadBtn = document.querySelector("#load-btn");
const statusEl = document.querySelector("#status");
const summaryEl = document.querySelector("#summary");
const usersEl = document.querySelector("#users");

const API_URL = "https://randomuser.me/api/?results=8";

let allUsers = [];

async function loadUsers() {
    try {
        statusEl.textContent = "در حال بارگذاری...";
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
        statusEl.textContent = "";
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

    // const age = document.createElement("p");
    // age.className = "card__age";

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
    for (const user of list) {
        const card = renderUser(user);
        usersEl.append(card);
    }
}