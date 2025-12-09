const btn = document.getElementById('btn');
const text = document.getElementById('text');

btn.addEventListener('click', () => {
 // 2秒（2000ミリ秒）後に実行
    setTimeout(() => {
        text.textContent = '2秒後に書き換わりました！';
    }, 2000);
});
