const listEl = document.getElementById("list");
const metaEl = document.getElementById("meta");
const speciesEl = document.getElementById("species");
const searchEl = document.getElementById("search");
const applyBtn = document.getElementById("apply");

const form = document.getElementById("createForm");
const msgEl = document.getElementById("msg");

function escapeHtml(s) {
    return (s ?? "").toString()
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

async function api(url, options) {
    const res = await fetch(url, options);
    if (!res.ok) {
        let err = `HTTP ${res.status}`;
        try {
            const data = await res.json();
            if (data?.error) err = data.error;
        } catch (_) {}
        throw new Error(err);
    }
    return res.json();
}

function itemTpl(a) {
    const img = a.imageUrl ? escapeHtml(a.imageUrl) : "";
    const fav = a.isFavorite ? '<span class="fav">★</span>' : "";
    const ageText = (a.age === null || a.age === undefined) ? "—" : a.age;

    return `
        <div class="item">
            <div class="top">
                <div class="imgbox">
                    ${img ? `<img src="${img}" alt="">` : ""}
                </div>
                <div>
                    <h3 class="title">${escapeHtml(a.name)}${fav}</h3>
                    <div class="badge">${escapeHtml(a.species)} • age: ${escapeHtml(ageText)}</div>
                </div>
            </div>
            <p class="desc">${escapeHtml(a.description || "")}</p>
            <div class="badge">imageUrl: <code>${escapeHtml(a.imageUrl || "")}</code></div>
        </div>
    `;
}

async function load() {
    const p = new URLSearchParams();
    if (speciesEl.value.trim()) p.set("species", speciesEl.value.trim());
    if (searchEl.value.trim()) p.set("search", searchEl.value.trim());

    const url = "/api/animals" + (p.toString() ? `?${p}` : "");
    const items = await api(url);

    metaEl.textContent = `total: ${items.length}`;
    listEl.innerHTML = items.map(itemTpl).join("");
}

applyBtn.addEventListener("click", () => load().catch(e => alert(e.message)));

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    msgEl.textContent = "";

    const fd = new FormData(form);
    const file = fd.get("image");

    if (!file || !file.name) {
        alert("Выбери картинку");
        return;
    }

    try {
        const created = await api("/api/animals/upload", {
            method: "POST",
            body: fd
        });

        msgEl.textContent = `Добавлено: id=${created.id}`;
        form.reset();
        await load();
    } catch (err) {
        alert(err.message);
    }
});

load().catch((err) => {
    metaEl.textContent = "Ошибка";
    console.error(err);
});
