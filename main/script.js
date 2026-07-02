function closeWindow(id) {
    document.getElementById(id).style.display = 'none';
}

function openWindow(id) {
    document.getElementById(id).style.display = 'flex';
    document.querySelectorAll('.window').forEach(w => w.style.zIndex = 1);
    document.getElementById(id).style.zIndex = 10;
}

function toggleStartMenu() {
    const menu = document.getElementById('start-menu');
    menu.classList.toggle('hidden');
}

document.querySelectorAll('.window').forEach(win => {
    const titleBar = win.querySelector('.title-bar');
    let isDragging = false;
    let offsetX, offsetY;

    titleBar.addEventListener('mousedown', (e) => {
        isDragging = true;
        offsetX = e.clientX - win.offsetLeft;
        offsetY = e.clientY - win.offsetTop;
        
        document.querySelectorAll('.window').forEach(w => w.style.zIndex = 1);
        win.style.zIndex = 10;
    });

    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        win.style.left = `${e.clientX - offsetX}px`;
        win.style.top = `${e.clientY - offsetY}px`;
    });

    document.addEventListener('mouseup', () => {
        isDragging = false;
    });
});