// ========================================
// نظام إدارة الأصناف
// products.js
// ========================================


// ========================================
// التحقق من تسجيل الدخول
// ========================================

const currentUser = JSON.parse(

    localStorage.getItem(
        "currentUser"
    )

);


if (
    !currentUser
) {

    window.location.href =
    "login.html";

}


// ========================================
// عرض بيانات المستخدم
// ========================================

const sidebarUserName =

document.getElementById(
    "sidebarUserName"
);


const sidebarUserRole =

document.getElementById(
    "sidebarUserRole"
);


if (
    sidebarUserName
) {

    sidebarUserName.textContent =

    currentUser.name ||
    "مستخدم";

}


if (
    sidebarUserRole
) {

    sidebarUserRole.textContent =

    currentUser.role === "admin"

    ?

    "مسؤول النظام"

    :

    "موظف";

}


// ========================================
// جلب الأصناف
// ========================================

let products = JSON.parse(

    localStorage.getItem(
        "inventoryProducts"
    )

) || [];


// ========================================
// تحديث الأصناف القديمة
// إضافة سعر = 0 إذا لم يكن موجودًا
// ========================================

products = products.map(

    function(
        product
    ) {

        return {

            ...product,

            price:

            product.price !== undefined

            ?

            Number(
                product.price
            )

            :

            0,

            quantity:

            Number(
                product.quantity
            ) || 0

        };

    }

);


// حفظ التحديث

localStorage.setItem(

    "inventoryProducts",

    JSON.stringify(
        products
    )

);


// ========================================
// حفظ الأصناف
// ========================================

function saveProducts() {

    localStorage.setItem(

        "inventoryProducts",

        JSON.stringify(
            products
        )

    );

}


// ========================================
// تنسيق السعر
// ========================================

function formatPrice(
    price
) {

    const validPrice =

    Number(
        price
    );


    if (
        Number.isNaN(
            validPrice
        )
    ) {

        return "0";

    }


    return validPrice.toLocaleString(

        "ar-EG",

        {

            minimumFractionDigits: 2,

            maximumFractionDigits: 2

        }

    );

}


// ========================================
// حالة الصنف
// ========================================

function getProductStatus(
    quantity
) {

    const currentQuantity =

    Number(
        quantity
    );


    if (
        currentQuantity === 0
    ) {

        return `

            <span class="status status-empty">

                نفد

            </span>

        `;

    }


    if (
        currentQuantity <= 5
    ) {

        return `

            <span class="status status-low">

                منخفض

            </span>

        `;

    }


    return `

        <span class="status status-good">

            متوفر

        </span>

    `;

}


// ========================================
// عرض الأصناف
// ========================================

function displayProducts(

    productsToDisplay = products

) {

    const table =

    document.getElementById(
        "productsTable"
    );


    const productsCount =

    document.getElementById(
        "productsCount"
    );


    if (
        !table
    ) {

        console.error(

            "لم يتم العثور على جدول الأصناف"

        );

        return;

    }


    table.innerHTML = "";


    if (
        productsCount
    ) {

        productsCount.textContent =

        productsToDisplay.length;

    }


    if (
        productsToDisplay.length === 0
    ) {

        table.innerHTML = `

            <tr>

                <td
                    colspan="7"
                    class="empty-row"
                >

                    📦 لا توجد أصناف لعرضها

                </td>

            </tr>

        `;

        return;

    }


    productsToDisplay.forEach(

        function(
            product
        ) {

            const safeCode =

            String(
                product.code
            );


            table.innerHTML += `

                <tr>


                    <!-- الكود -->

                    <td>

                        ${product.code}

                    </td>


                    <!-- اسم الصنف -->

                    <td>

                        ${product.name}

                    </td>


                    <!-- المنشأ -->

                    <td>

                        ${product.origin || "-"}

                    </td>


                    <!-- السعر -->

                    <td>

                        ${formatPrice(
                            product.price
                        )}

                        جنيه

                    </td>


                    <!-- الرصيد -->

                    <td>

                        ${Number(
                            product.quantity
                        )}

                    </td>


                    <!-- الحالة -->

                    <td>

                        ${getProductStatus(
                            product.quantity
                        )}

                    </td>


                    <!-- الإجراءات -->

                    <td>

                        <div class="action-buttons">


                            <button

                                type="button"

                                class="edit-button"

                                onclick="openEditModal('${safeCode}')"

                            >

                                ✏️ تعديل

                            </button>


                            <button

                                type="button"

                                class="delete-button"

                                onclick="deleteProduct('${safeCode}')"

                            >

                                🗑️ حذف

                            </button>


                        </div>

                    </td>


                </tr>

            `;

        }

    );

}


// ========================================
// إضافة صنف جديد
// ========================================

const productForm =

document.getElementById(
    "productForm"
);


if (
    productForm
) {

    productForm.addEventListener(

        "submit",

        function(
            event
        ) {

            event.preventDefault();


            const code =

            document
            .getElementById(
                "productCode"
            )
            .value
            .trim()
            .toUpperCase();


            const name =

            document
            .getElementById(
                "productName"
            )
            .value
            .trim();


            const origin =

            document
            .getElementById(
                "productOrigin"
            )
            .value
            .trim();


            const priceInput =

            document
            .getElementById(
                "productPrice"
            );


            const quantityInput =

            document
            .getElementById(
                "productQuantity"
            );


            const price =

            Number(
                priceInput.value
            );


            const quantity =

            Number(
                quantityInput.value
            );


            // التحقق من البيانات

            if (
                code === ""
            ) {

                alert(

                    "⚠️ أدخل كود الصنف"

                );

                return;

            }


            if (
                name === ""
            ) {

                alert(

                    "⚠️ أدخل اسم الصنف"

                );

                return;

            }


            if (
                price < 0

                ||

                Number.isNaN(
                    price
                )

            ) {

                alert(

                    "⚠️ أدخل سعرًا صحيحًا"

                );

                return;

            }


            if (
                quantity < 0

                ||

                Number.isNaN(
                    quantity
                )

            ) {

                alert(

                    "⚠️ أدخل كمية صحيحة"

                );

                return;

            }


            // منع تكرار الكود

            const existingProduct =

            products.find(

                function(
                    product
                ) {

                    return (

                        String(
                            product.code
                        )
                        .toUpperCase()

                        ===

                        code

                    );

                }

            );


            if (
                existingProduct
            ) {

                alert(

                    "❌ كود الصنف موجود بالفعل"

                );

                return;

            }


            // إنشاء الصنف

            const newProduct = {

                code:

                code,


                name:

                name,


                origin:

                origin,


                price:

                price,


                quantity:

                quantity

            };


            // إضافة الصنف

            products.push(

                newProduct

            );


            // حفظ البيانات

            saveProducts();


            // تحديث الجدول

            displayProducts();


            // تفريغ الخانات

            productForm.reset();


            // إعادة القيم الافتراضية

            document
            .getElementById(
                "productPrice"
            )
            .value = 0;


            document
            .getElementById(
                "productQuantity"
            )
            .value = 0;


            alert(

                "تمت إضافة الصنف بنجاح ✅"

            );

        }

    );

}


// ========================================
// البحث
// ========================================

function searchProducts() {

    const searchInput =

    document.getElementById(
        "searchInput"
    );


    if (
        !searchInput
    ) {

        return;

    }


    const searchValue =

    searchInput
    .value
    .trim()
    .toLowerCase();


    if (
        searchValue === ""
    ) {

        displayProducts();

        return;

    }


    const filteredProducts =

    products.filter(

        function(
            product
        ) {

            const code =

            String(
                product.code || ""
            )
            .toLowerCase();


            const name =

            String(
                product.name || ""
            )
            .toLowerCase();


            const origin =

            String(
                product.origin || ""
            )
            .toLowerCase();


            return (

                code.includes(
                    searchValue
                )

                ||

                name.includes(
                    searchValue
                )

                ||

                origin.includes(
                    searchValue
                )

            );

        }

    );


    displayProducts(

        filteredProducts

    );

}


// ========================================
// زر البحث
// ========================================

const searchButton =

document.getElementById(
    "searchButton"
);


if (
    searchButton
) {

    searchButton.addEventListener(

        "click",

        searchProducts

    );

}


// ========================================
// البحث أثناء الكتابة
// ========================================

const searchInput =

document.getElementById(
    "searchInput"
);


if (
    searchInput
) {

    searchInput.addEventListener(

        "input",

        searchProducts

    );

}


// ========================================
// عرض كل الأصناف
// ========================================

const showAllButton =

document.getElementById(
    "showAllButton"
);


if (
    showAllButton
) {

    showAllButton.addEventListener(

        "click",

        function() {

            if (
                searchInput
            ) {

                searchInput.value = "";

            }


            displayProducts();

        }

    );

}


// ========================================
// فتح نافذة التعديل
// ========================================

function openEditModal(
    productCode
) {

    const product =

    products.find(

        function(
            item
        ) {

            return (

                String(
                    item.code
                )

                ===

                String(
                    productCode
                )

            );

        }

    );


    if (
        !product
    ) {

        alert(

            "❌ تعذر العثور على الصنف"

        );

        return;

    }


    document
    .getElementById(
        "editProductCode"
    )
    .value =

    product.code;


    document
    .getElementById(
        "editCode"
    )
    .value =

    product.code;


    document
    .getElementById(
        "editName"
    )
    .value =

    product.name;


    document
    .getElementById(
        "editOrigin"
    )
    .value =

    product.origin || "";


    document
    .getElementById(
        "editPrice"
    )
    .value =

    Number(
        product.price
    );


    document
    .getElementById(
        "editQuantity"
    )
    .value =

    Number(
        product.quantity
    );


    document
    .getElementById(
        "editModal"
    )
    .classList.add(

        "show"

    );

}


window.openEditModal =

openEditModal;


// ========================================
// إغلاق نافذة التعديل
// ========================================

function closeEditModal() {

    const editModal =

    document.getElementById(
        "editModal"
    );


    if (
        editModal
    ) {

        editModal.classList.remove(

            "show"

        );

    }

}


const closeModal =

document.getElementById(
    "closeModal"
);


if (
    closeModal
) {

    closeModal.addEventListener(

        "click",

        closeEditModal

    );

}


// إغلاق عند الضغط خارج النافذة

const editModal =

document.getElementById(
    "editModal"
);


if (
    editModal
) {

    editModal.addEventListener(

        "click",

        function(
            event
        ) {

            if (

                event.target
                ===
                editModal

            ) {

                closeEditModal();

            }

        }

    );

}


// ========================================
// حفظ تعديل الصنف
// ========================================

const editForm =

document.getElementById(
    "editForm"
);


if (
    editForm
) {

    editForm.addEventListener(

        "submit",

        function(
            event
        ) {

            event.preventDefault();


            const oldCode =

            document
            .getElementById(
                "editProductCode"
            )
            .value;


            const newCode =

            document
            .getElementById(
                "editCode"
            )
            .value
            .trim()
            .toUpperCase();


            const newName =

            document
            .getElementById(
                "editName"
            )
            .value
            .trim();


            const newOrigin =

            document
            .getElementById(
                "editOrigin"
            )
            .value
            .trim();


            const newPrice =

            Number(

                document
                .getElementById(
                    "editPrice"
                )
                .value

            );


            const newQuantity =

            Number(

                document
                .getElementById(
                    "editQuantity"
                )
                .value

            );


            // التحقق

            if (

                newCode === ""

                ||

                newName === ""

            ) {

                alert(

                    "⚠️ الكود والاسم مطلوبان"

                );

                return;

            }


            if (

                newPrice < 0

                ||

                Number.isNaN(
                    newPrice
                )

            ) {

                alert(

                    "⚠️ أدخل سعرًا صحيحًا"

                );

                return;

            }


            if (

                newQuantity < 0

                ||

                Number.isNaN(
                    newQuantity
                )

            ) {

                alert(

                    "⚠️ أدخل رصيدًا صحيحًا"

                );

                return;

            }


            // منع تكرار الكود

            const duplicateProduct =

            products.find(

                function(
                    product
                ) {

                    return (

                        String(
                            product.code
                        )
                        .toUpperCase()

                        ===

                        newCode

                        &&

                        String(
                            product.code
                        )

                        !==

                        String(
                            oldCode
                        )

                    );

                }

            );


            if (
                duplicateProduct
            ) {

                alert(

                    "❌ الكود الجديد مستخدم لصنف آخر"

                );

                return;

            }


            // البحث عن الصنف

            const product =

            products.find(

                function(
                    item
                ) {

                    return (

                        String(
                            item.code
                        )

                        ===

                        String(
                            oldCode
                        )

                    );

                }

            );


            if (
                !product
            ) {

                alert(

                    "❌ تعذر تعديل الصنف"

                );

                return;

            }


            // حفظ التعديلات

            product.code =

            newCode;


            product.name =

            newName;


            product.origin =

            newOrigin;


            product.price =

            newPrice;


            product.quantity =

            newQuantity;


            // حفظ وتحديث

            saveProducts();


            displayProducts();


            closeEditModal();


            alert(

                "تم حفظ التعديلات بنجاح ✅"

            );

        }

    );

}


// ========================================
// حذف صنف
// ========================================

function deleteProduct(
    productCode
) {

    const product =

    products.find(

        function(
            item
        ) {

            return (

                String(
                    item.code
                )

                ===

                String(
                    productCode
                )

            );

        }

    );


    if (
        !product
    ) {

        alert(

            "❌ الصنف غير موجود"

        );

        return;

    }


    const confirmation =

    confirm(

        `هل تريد حذف الصنف:

${product.name}

؟`

    );


    if (
        !confirmation
    ) {

        return;

    }


    products =

    products.filter(

        function(
            item
        ) {

            return (

                String(
                    item.code
                )

                !==

                String(
                    productCode
                )

            );

        }

    );


    saveProducts();


    displayProducts();


    alert(

        "تم حذف الصنف بنجاح 🗑️"

    );

}


window.deleteProduct =

deleteProduct;


// ========================================
// تشغيل الصفحة
// ========================================

displayProducts();