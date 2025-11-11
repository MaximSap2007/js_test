const btn = document.getElementById('createBtn');
const form = document.getElementById('form');
const H = document.querySelector('header');
const toolbar = document.getElementsByClassName('toolbar');
const productsRoot = document.getElementById('productsRoot');
let formActive = false;
const categoryFilter = document.getElementById('categoryFilter');

function formF()
{
    form.innerHTML = 
            `
            <h2>Create New Product</h2>
            <form id="productForm">
                <label for="name">Name:</label>
                <input type="text" id="name" name="name" required>
                <div class="error" id="err-name"></div>

                <label for="category">Category:</label>
                <input type="text" id="category" name="category" required>
                <div class="error" id="err-category"></div>

                <label for="price">Price:</label>
                <input type="number" id="price" name="price" min="0" required>
                <div class="error" id="err-price"></div>

                <label for="image">Image URL:</label>
                <input type="url" id="image" name="image" required>
                <div class="error" id="err-image"></div>

                <label for="description">Description:</label>
                <input type="text" id="description" name="description" required>
                <div class="error" id="err-description"></div>

                <br>
                <br>
                <button type="submit" class="btn">Add Product</button>
            </form>
            <style>
                #productForm 
                {
                max-width: 900px;
                margin: 30px auto;
                background: #fff;
                padding: 24px;
                border-radius: 12px;
                box-shadow: 0 6px 20px rgba(0,0,0,0.08);
                text-align: center;
                }
                #productForm .error{color:#b00020;margin-top:6px;font-size:13px}
            </style>
            `;
}


class InputForm
{
    formFunc()
    {
        btn.addEventListener('click', () =>
        {
            // only open form if it's not already active
            if (formActive) return;
            formActive = true;
            if (H) H.style.display = 'none';
            if (toolbar && toolbar[0]) toolbar[0].style.display = 'none';
            if (productsRoot) productsRoot.style.display = 'none';
            formF();
        });
    }
}
const inputForm = new InputForm();
inputForm.formFunc();

// Delegated validation handler: container 'form' holds the injected productForm
if (form) {
    form.addEventListener('submit', function(e) {
        const target = e.target;
        if (!target || target.id !== 'productForm') return; // not our form
        e.preventDefault();
        // gather values
        const name = target.querySelector('#name');
        const categoryInput = target.querySelector('#category');
        const price = target.querySelector('#price');
        const image = target.querySelector('#image');
        const description = target.querySelector('#description');

        // clear previous errors
        ['err-name','err-category','err-price','err-image','err-description'].forEach(id=>{ const el=document.getElementById(id); if(el) el.textContent=''; });

        let ok = true;
        const setErr = (id, msg) => { const el = document.getElementById(id); if (el) el.textContent = msg; };
        if (!name || !name.value.trim()) { setErr('err-name', 'Name is required'); ok = false; }
        if (!categoryInput || !categoryInput.value.trim()) { setErr('err-category', 'Category is required'); ok = false; }
        if (!price || price.value === '') { setErr('err-price', 'Price is required'); ok = false; }
        else if (Number(price.value) < 0) { setErr('err-price', 'Price must be >= 0'); ok = false; }
        if (!image || !image.value.trim()) { setErr('err-image', 'Image URL is required'); ok = false; }
        else {
            try { new URL(image.value); } catch(ex) { setErr('err-image', 'Invalid URL'); ok = false; }
        }
        if (!description || !description.value.trim()) { setErr('err-description', 'Description is required'); ok = false; }

        if (!ok) return;

        // If valid, do something: for now append to console and reset UI
        const product = {
            id: 'id_' + Math.random().toString(36).slice(2,9),
            title: name.value.trim(),
            category: categoryInput.value.trim(),
            price: Number(price.value),
            image: image.value.trim(),
            description: description.value.trim(),
            createdAt: new Date().toISOString()
        };
        console.log('Product valid:', product);
        alert('Product is valid and would be created (see console).');
    // reset form and show products root again
    target.reset();
    formActive = false; // mark form as closed
    // remove the injected form
    if (form) form.innerHTML = '';
    if (toolbar && toolbar[0]) toolbar[0].style.display = '';
    if (H) H.style.display = '';
        
        //formF().remove();
        // Render product card properly using DOM APIs
        if (productsRoot)
        {
            const card = document.createElement('div');
            card.className = 'product-card';

            const imgEl = document.createElement('img');
            imgEl.src = product.image;
            imgEl.alt = product.title;
            imgEl.style.width = '75%';
            card.appendChild(imgEl);

            const titleEl = document.createElement('h3');
            titleEl.textContent = product.title;
            card.appendChild(titleEl);

            const descEl = document.createElement('p');
            descEl.textContent = product.description;
            card.appendChild(descEl);

            const btn_del = document.createElement('button');
            btn_del.href = 'order.html';
            btn_del.className = 'link_text';
            btn_del.textContent = 'Видалити';
            card.appendChild(btn_del);
            btn_del.addEventListener('click', () => {
                card.remove();
            });

            function formF_show(img, title, description)
            {
                form.innerHTML = 
                `
                <h2>Create New Product</h2>
                <form id="productForm">
                    <label for="name">Name:</label>
                    <input type="text" id="name" name="name" required value="${title}">
                    <div class="error" id="err-name"></div>

                <label for="image">Image URL:</label>
                <input type="url" id="image" name="image" required value="${img}">
                <div class="error" id="err-image"></div>

                <label for="description">Description:</label>
                <input type="text" id="description" name="description" required value="${description}">
                <div class="error" id="err-description"></div>

                <br>
                <br>
                <button type="submit" class="btn">Save Changes</button>
                </form>
                <style>
                #productForm 
                {
                max-width: 900px;
                margin: 30px auto;
                background: #fff;
                padding: 24px;
                border-radius: 12px;
                box-shadow: 0 6px 20px rgba(0,0,0,0.08);
                text-align: center;
                }
                #productForm .error{color:#b00020;margin-top:6px;font-size:13px}
                </style>
                `;
            }

            const btn_change = document.createElement('button');
            btn_change.href = 'order.html';
            btn_change.className = 'link_text';
            btn_change.textContent = 'Змінити';
            card.appendChild(btn_change);
            btn_change.addEventListener('click', () => {
                formF_show();
            });

            productsRoot.style.display = '';
            productsRoot.appendChild(card);

            if(categoryFilter.value = product.category) 
            {
                productsRoot.appendChild(card);
            }
            if(sortSelect.value = product.price) {
                productsRoot.appendChild(card);
            }
            if(sortSelect.value = product.date) {
                productsRoot.appendChild(card);
        };
    };
    });
}