
const productForm = document.getElementById('productForm');
const productContainer = document.getElementById('productContainer');

const productNameControl = document.getElementById('productNameControl');
const productIdControl = document.getElementById('productIdControl');
const categoryControl = document.getElementById('categoryControl');
const brandControl = document.getElementById('brandControl');
const priceControl = document.getElementById('priceControl');
const quantityControl = document.getElementById('quantityControl');

const addProductBtn = document.getElementById('addProductBtn');
const updateProductBtn = document.getElementById('updateProductBtn');


// Database

let productArr = [];

let getData = localStorage.getItem('productArr');

if (getData !== null) {
    let parsedData = JSON.parse(getData);

    if (Array.isArray(parsedData)) {
        productArr = parsedData;
    } else {
        productArr = [];
    }
}


// Save Data

function saveData() {
    localStorage.setItem('productArr', JSON.stringify(productArr));
}


// Read Function

function createList(arr) {

    let result = '';

    if (!Array.isArray(arr)) {
        console.error('Product data must be an Array');
        return;
    }

    arr.forEach((ele, i) => {

        result += `
        <tr>
            <td>${i + 1}</td>
            <td>${ele.productName}</td>
            <td>${ele.productId}</td>
            <td>${ele.category}</td>
            <td>${ele.brand}</td>
            <td>${ele.price}</td>
            <td>${ele.quantity}</td>

            <td>
                <button class="btn btn-info btn-sm"
                data-id="${ele.productUUID}"
                onclick="onEdit(this)">Edit</button>

                <button class="btn btn-danger btn-sm"
                data-id="${ele.productUUID}"
                onclick="onRemove(this)">Remove</button>
            </td>
        </tr>`;
    });

    productContainer.innerHTML = result;
}

createList(productArr);


// Add Functionality

function onProductAdd(eve) {

    eve.preventDefault();

    let productObj = {

        productName: productNameControl.value,
        productId: productIdControl.value,
        category: categoryControl.value,
        brand: brandControl.value,
        price: priceControl.value,
        quantity: quantityControl.value,

        productUUID: crypto.randomUUID()
    };

    productArr.push(productObj);

    saveData();

    createList(productArr);

    productForm.reset();

    Swal.fire({
        title: 'Product added successfully!',
        timer: 3000,
        icon: 'success'
    });
}


// Edit Functionality

function onEdit(ele) {

    let EDIT_ID = ele.dataset.id;

    let EDIT_OBJ = productArr.find(product => {
        return product.productUUID === EDIT_ID;
    });

    if (!EDIT_OBJ) return;

    productNameControl.value = EDIT_OBJ.productName;
    productIdControl.value = EDIT_OBJ.productId;
    categoryControl.value = EDIT_OBJ.category;
    brandControl.value = EDIT_OBJ.brand;
    priceControl.value = EDIT_OBJ.price;
    quantityControl.value = EDIT_OBJ.quantity;

    addProductBtn.classList.add('d-none');
    updateProductBtn.classList.remove('d-none');

    productNameControl.setAttribute('data-edit-id', EDIT_ID);
}


// Update Functionality

function onProductUpdate(eve) {

    eve.preventDefault();

    let UPDATE_ID = productNameControl.getAttribute('data-edit-id');

    let UPDATED_OBJ = productArr.find(product => {
        return product.productUUID === UPDATE_ID;
    });

    if (!UPDATED_OBJ) return;

    UPDATED_OBJ.productName = productNameControl.value;
    UPDATED_OBJ.productId = productIdControl.value;
    UPDATED_OBJ.category = categoryControl.value;
    UPDATED_OBJ.brand = brandControl.value;
    UPDATED_OBJ.price = priceControl.value;
    UPDATED_OBJ.quantity = quantityControl.value;

    saveData();

    productForm.reset();

    updateProductBtn.classList.add('d-none');
    addProductBtn.classList.remove('d-none');

    productNameControl.removeAttribute('data-edit-id');

    createList(productArr);

    Swal.fire({
        title: 'Product updated successfully!',
        timer: 3000,
        icon: 'success'
    });
}


// Remove Functionality

function onRemove(ele) {

    let getconfirm = confirm('Are you sure?');

    if (getconfirm) {

        let REMOVE_ID = ele.dataset.id;

        let removeIndex = productArr.findIndex(product => {
            return product.productUUID === REMOVE_ID;
        });

        if (removeIndex !== -1) {

            productArr.splice(removeIndex, 1);

            saveData();

            createList(productArr);

            Swal.fire({
                title: 'Product removed successfully!',
                timer: 3000,
                icon: 'success'
            });
        }
    }
}


// Event Listeners

productForm.addEventListener('submit', onProductAdd);

updateProductBtn.addEventListener('click', onProductUpdate);
