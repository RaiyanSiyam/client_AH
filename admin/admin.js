document.addEventListener('DOMContentLoaded', () => {
    const galleryForm = document.getElementById('gallery-form');
    const endorsementsForm = document.getElementById('endorsements-form');
    const pressForm = document.getElementById('press-form');
    const manifestoForm = document.getElementById('manifesto-form');

    const galleryList = document.getElementById('gallery-list');
    const endorsementsList = document.getElementById('endorsements-list');
    const pressList = document.getElementById('press-list');
    const manifestoList = document.getElementById('manifesto-list');

    const fetchData = async (endpoint, listElement) => {
        const response = await fetch(`/api/${endpoint}`);
        const data = await response.json();
        listElement.innerHTML = '';
        data.forEach(item => {
            const div = document.createElement('div');
            div.innerHTML = `<span>${JSON.stringify(item)}</span><button data-id="${item.id}" class="delete">Delete</button>`;
            listElement.appendChild(div);
        });
    };

    const postData = async (endpoint, data) => {
        await fetch(`/api/${endpoint}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
    };

    const deleteData = async (endpoint, id) => {
        await fetch(`/api/${endpoint}/${id}`, { method: 'DELETE' });
    };

    galleryForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(galleryForm);
        const data = Object.fromEntries(formData.entries());
        await postData('gallery', data);
        fetchData('gallery', galleryList);
        galleryForm.reset();
    });

    endorsementsForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(endorsementsForm);
        const data = Object.fromEntries(formData.entries());
        await postData('endorsements', data);
        fetchData('endorsements', endorsementsList);
        endorsementsForm.reset();
    });

    pressForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(pressForm);
        const data = Object.fromEntries(formData.entries());
        await postData('press', data);
        fetchData('press', pressList);
        pressForm.reset();
    });

    manifestoForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(manifestoForm);
        const data = Object.fromEntries(formData.entries());
        await postData('manifesto', data);
        fetchData('manifesto', manifestoList);
        manifestoForm.reset();
    });

    document.body.addEventListener('click', async (e) => {
        if (e.target.classList.contains('delete')) {
            const id = e.target.dataset.id;
            const endpoint = e.target.closest('.section').querySelector('h2').textContent.toLowerCase();
            await deleteData(endpoint, id);
            fetchData(endpoint, e.target.closest('.section').querySelector('div'));
        }
    });

    fetchData('gallery', galleryList);
    fetchData('endorsements', endorsementsList);
    fetchData('press', pressList);
    fetchData('manifesto', manifestoList);
});
