function makeDraggable(el, id) {
    let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;

    // Support both mouse and touch
    el.onmousedown = dragStart;
    el.addEventListener('touchstart', dragStart, { passive: false });

    function dragStart(e) {
        if (e.target.tagName === 'TEXTAREA') return;
        
        // Get initial coordinates based on event type
        const clientX = e.type === 'touchstart' ? e.touches[0].clientX : e.clientX;
        const clientY = e.type === 'touchstart' ? e.touches[0].clientY : e.clientY;

        pos3 = clientX;
        pos4 = clientY;

        if (e.type === 'mousedown') {
            document.onmouseup = dragEnd;
            document.onmousemove = elementDrag;
        } else {
            document.addEventListener('touchend', dragEnd);
            document.addEventListener('touchmove', elementDrag, { passive: false });
        }
        
        el.style.zIndex = 1000;
    }

    function elementDrag(e) {
        // Prevent screen scrolling while moving a note
        if (e.type === 'touchmove') e.preventDefault();

        const clientX = e.type === 'touchmove' ? e.touches[0].clientX : e.clientX;
        const clientY = e.type === 'touchmove' ? e.touches[0].clientY : e.clientY;

        pos1 = pos3 - clientX;
        pos2 = pos4 - clientY;
        pos3 = clientX;
        pos4 = clientY;

        const newY = el.offsetTop - pos2;
        const newX = el.offsetLeft - pos1;

        el.style.top = newY + "px";
        el.style.left = newX + "px";

        const noteObj = notesData.find(n => n.id === id);
        if (noteObj) {
            noteObj.x = newX;
            noteObj.y = newY;
        }
    }

    function dragEnd() {
        document.onmouseup = null;
        document.onmousemove = null;
        document.removeEventListener('touchend', dragEnd);
        document.removeEventListener('touchmove', elementDrag);
        
        el.style.zIndex = 1;
        saveAll();
    }
}