// ボタン要素を取得（DOM操作）
const button = document.getElementById("btn");

// 文章の要素を取得（DOM操作）
const text = document.getElementById("text");

// ボタンクリック時に文章を書き換える（DOM操作）
button.addEventListener("click", () => {
    text.textContent = "ボタンをクリックしました";
});
