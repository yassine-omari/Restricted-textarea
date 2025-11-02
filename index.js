const containers = document.querySelectorAll('.container');

containers.forEach(container => {
    const textarea = container.querySelector('textarea');
    const maxLength = textarea.getAttribute('maxlength');
    const counter = container.querySelector('.char-count');


    textarea.addEventListener('input', () => {
        const currentlength = textarea.value.length;
        counter.textContent = `${currentlength} / ${maxLength}`;
        if (currentlength >= maxLength) {
            textarea.classList.add('limit-reached');
            counter.style.color = 'red';
        } else {
            textarea.classList.remove('limit-reached');
            counter.style.color = '';
        }
    });



})

