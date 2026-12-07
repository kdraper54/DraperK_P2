const trail = document.querySelector('#paw-trail');

function createPaws(startX, startY, endX, endY, count, angle) {

    for (let i = 0; i < count; i++) {

        const paw = document.createElement('img');

        paw.src = 'media/single-paw.svg';
        paw.className = 'paw';
        paw.alt = '';

        let x = startX + (endX - startX) * i / count;
        let y = startY + (endY - startY) * i / count;

        if (i % 2 === 0) {
            if (startX === endX) {
                x += 1;
            } else {
                y += 0.5;
            }
        }

        paw.style.left = x + '%';
        paw.style.top = y + '%';
        paw.style.transform = 'translate(-50%, -50%) rotate(' + (angle + 180) + 'deg)';

        trail.appendChild(paw);
    }
}

createPaws(96, 0, 96, 19, 20, 180);
createPaws(96, 19, 3, 19, 30, 270);
createPaws(3, 19, 3, 46, 35, 180);
createPaws(3, 46, 96, 46, 30, 90);
createPaws(96, 46, 96, 68, 30, 180);
createPaws(96, 68, 3, 68, 30, 270);
createPaws(3, 68, 3, 91, 24, 180);

const paws = document.querySelectorAll('.paw');

function highlightPaws() {

    const rect = trail.getBoundingClientRect();
    const progress = (window.innerHeight / 2 - rect.top) / rect.height;

    for (let i = 0; i < paws.length; i++) {

        if (i / paws.length < progress) {
            paws[i].classList.add('active');
        } else {
            paws[i].classList.remove('active');
        }
    }
}

window.addEventListener('scroll', highlightPaws);

highlightPaws();
