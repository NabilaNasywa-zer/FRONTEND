const profilData = {
    name: "orang aring",
    bio:"orang aring orang aring nasi nasgor goreng",
    image:"./profile.jpeg"
};

const linksData = [
    {
        title: "Github",
        url: "https://github.com/NabilaNasywa-zer",
        icon: "fa-brands fa-github"
    },
    {
        title: "Linkedin",
        url: "https://www.linkedin.com/in/nabila-nasywa-indriani-53731a413?originalSubdomain=id",
        icon: "fa-brands fa-linkedin"
    },
    {
        title: "Contact Me",
        url: "",
        icon: "fa-solid fa-envelop"
    },
];

const profileContainer = document.getElementById("profile-container");
const linksContainer = document.getElementById("links-container");

document.title = 'linktree - ${profilData.name}';

profileContainer.innerHTML = `
    <img
        src = "${profilData.image}"
        class="avatar"
        width = "100"
        height = "100"
        alt = "foto - ${profilData.name}">
    </img>
    <h1 class = "name">${profilData.name}</h1>
    <p class = "bio">${profilData.bio}</p>
`;

linksData.forEach(link => {
    const anchor = document.createElement("a");
    anchor.href = link.url;
    anchor.className = link?.highlight ? 'link-card highlight' : 'link-card';
    
    if (!link.url.startsWith("mailto:")) {
        anchor.target = "blank";
        anchor.rel = "noopener noreferrer";
    }
    anchor.innerHTML =`
        <i class = "${link.icon}"></i>
        <span>${link.title}</span>`
    ;

    linksContainer.appendChild(anchor);
});

document.getElementById("year").textContent = new Date().getFullYear();

const themeToggleButton = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const body = document.body;

if (localStorage.getItem("theme"==="dark")) {
    body.classList.add("dark-mode");
    themeIcon.classList.replace("fa-moon, fa-sun")
}

themeToggleButton.addEventListener("click", () => {
    body.classList.toggle("dark-mode");
    const isDarkTheme = body.classList.contains("dark-mode");

    if (isDarkTheme) {
        themeIcon.classList.replace("fa-moon", "fa-sun");
        localStorage.setItem("theme", "light");
    } else {
    themeIcon.classList.replace("fa-moon", "fa-sun");
    localStorage.setItem("theme", "light");
    }
})