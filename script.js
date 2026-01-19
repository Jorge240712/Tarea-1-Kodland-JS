const luzRoja = document.querySelector('.luz1');
        const luzAmarilla = document.querySelector('.luz2');
        const luzVerde = document.querySelector('.luz3');

        luzRoja.addEventListener('click', () => {
            luzRoja.style.backgroundColor = 'red';
            luzRoja.style.color = 'white';
        });

        luzAmarilla.addEventListener('click', () => {
            luzAmarilla.style.backgroundColor = 'yellow';
            luzAmarilla.style.color = 'black';
        });

        luzVerde.addEventListener('click', () => {
            luzVerde.style.backgroundColor = 'green';
            luzVerde.style.color = 'white';
        });
