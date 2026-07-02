function closeWindow(id) {
    document.getElementById(id).style.display = 'none';
}

function openWindow(id) {
    const win = document.getElementById(id);
    win.style.display = 'flex';
    
    document.querySelectorAll('.window').forEach(w => {
        if (!w.classList.contains('pinned')) {
            w.style.zIndex = 1;
        }
    });
    
    if (win.classList.contains('pinned')) {
        win.style.zIndex = 999;
    } else {
        win.style.zIndex = 10;
    }
}

function toggleStartMenu() {
    const menu = document.getElementById('start-menu');
    menu.classList.toggle('hidden');
}

function pinWindow(event, id) {
    event.stopPropagation();
    const win = document.getElementById(id);
    win.classList.toggle('pinned');
    
    if (win.classList.contains('pinned')) {
        win.style.zIndex = 999;
    } else {
        win.style.zIndex = 10;
    }
}

document.querySelectorAll('.window').forEach(win => {
    const titleBar = win.querySelector('.title-bar');
    let isDragging = false;
    let offsetX, offsetY;

    titleBar.addEventListener('mousedown', (e) => {
        if (e.target.classList.contains('pin-btn') || e.target.classList.contains('close-btn')) return;
        
        isDragging = true;
        offsetX = e.clientX - win.offsetLeft;
        offsetY = e.clientY - win.offsetTop;
        
        document.querySelectorAll('.window').forEach(w => {
            if (!w.classList.contains('pinned')) {
                w.style.zIndex = 1;
            }
        });
        
        if (!win.classList.contains('pinned')) {
            win.style.zIndex = 10;
        }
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