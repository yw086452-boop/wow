// 1. 圖片滑鼠移入 / 移出切換
const ncyu = document.getElementById("logo");

ncyu.addEventListener("mouseover", function () {
	this.src =
		"https://cdn.discordapp.com/avatars/818029025842036747/4aadcc6a81cee35e6a78d03ea29220c3.webp?size=1536";
});

ncyu.addEventListener("mouseout", function () {
	this.src =
		"https://cdn.discordapp.com/avatars/854271294156308490/9e774385ac043fcf3ed8326b76e7d426.webp?size=1536";
});

// 2. NCYU 公佈欄新增功能
const titleInput = document.getElementById("title");
const contentInput = document.getElementById("content");
const btn = document.getElementById("btn");
const list = document.getElementById("list");

function news() {
	const titleText = titleInput.value.trim();
	const contentText = contentInput.value.trim();

	if (!titleText && !contentText) return;

	list.innerHTML += `
    <div class="news">
      <h2>${titleText}</h2>
      <p>${contentText}</p>
      <hr>
    </div>
  `;

	titleInput.value = "";
	contentInput.value = "";
}

btn.addEventListener("click", news);