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

document
.getElementById(
    "sidebarUserName"
)
.textContent =

currentUser.name;


document
.getElementById(
    "sidebarUserRole"
)
.textContent =

currentUser.role === "admin"

?

"مسؤول النظام"

:

"موظف";


// ========================================
// جلب بيانات الأصناف
// ========================================

let products = JSON.parse(

    localStorage.getItem(
        "inventoryProducts"
    )

) || [];


// ========================================
// جلب سجل الحركات
// ========================================

let movements = JSON.parse(

    localStorage.getItem(
        "inventoryMovements"
    )

) || [];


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
// حفظ الحركات
// ========================================

function saveMovements() {

    localStorage.setItem(

        "inventoryMovements",

        JSON.stringify(
            movements
        )

    );

}


// ========================================
// إنشاء رقم حركة
// ========================================

function createMovementId() {

    return (

        "MOV-"

        +

        Date.now()

        +

        "-"

        +

        Math.floor(

            Math.random()
            *
            1000

        )

    );

}


// ========================================
// ضبط تاريخ اليوم تلقائيًا
// ========================================

function setCurrentDateAndTime() {

    const now =

    new Date();


    const year =

    now.getFullYear();


    const month =

    String(

        now.getMonth()
        +
        1

    ).padStart(

        2,

        "0"

    );


    const day =

    String(

        now.getDate()

    ).padStart(

        2,

        "0"

    );


    const hours =

    String(

        now.getHours()

    ).padStart(

        2,

        "0"

    );


    const minutes =

    String(

        now.getMinutes()

    ).padStart(

        2,

        "0"

    );


    document
    .getElementById(
        "movementDate"
    )
    .value =

    `${year}-${month}-${day}`;


    document
    .getElementById(
        "movementTime"
    )
    .value =

    `${hours}:${minutes}`;

}


// ========================================
// تحميل الأصناف داخل القائمة
// ========================================

function loadProductsInSelect() {

    const select =

    document.getElementById(
        "movementProduct"
    );


    select.innerHTML = `

        <option value="">

            اختر الصنف

        </option>

    `;


    products.forEach(

        function(
            product
        ) {

            select.innerHTML += `

                <option
                    value="${product.code}"
                >

                    ${product.code}

                    -

                    ${product.name}

                    |

                    الرصيد:

                    ${product.quantity}

                </option>

            `;

        }

    );

}


// ========================================
// عرض الحركات
// ========================================

function displayMovements(

    movementsToDisplay =
    movements

) {

    const table =

    document.getElementById(
        "movementsTable"
    );


    table.innerHTML = "";


    document
    .getElementById(
        "movementsCount"
    )
    .textContent =

    movementsToDisplay.length;


    if (

        movementsToDisplay.length
        ===
        0

    ) {

        table.innerHTML = `

            <tr>

                <td
                    colspan="10"
                    class="empty-row"
                >

                    📋 لا توجد حركات لعرضها

                </td>

            </tr>

        `;

        return;

    }


    movementsToDisplay

    .slice()

    .reverse()

    .forEach(

        function(
            movement
        ) {

            const typeText =

            movement.type
            ===
            "in"

            ?

            "➕ توريد"

            :

            "➖ صرف";


            const typeClass =

            movement.type
            ===
            "in"

            ?

            "movement-in"

            :

            "movement-out";


            const quantityClass =

            movement.type
            ===
            "in"

            ?

            "quantity-in"

            :

            "quantity-out";


            const quantitySymbol =

            movement.type
            ===
            "in"

            ?

            "+"

            :

            "-";


            table.innerHTML += `

                <tr>

                    <td>

                        ${movement.id}

                    </td>


                    <td>

                        ${movement.date}

                    </td>


                    <td>

                        ${movement.time}

                    </td>


                    <td>

                        ${movement.productCode}

                    </td>


                    <td>

                        ${movement.productName}

                    </td>


                    <td>

                        <span
                            class="
                            movement-type
                            ${typeClass}
                            "
                        >

                            ${typeText}

                        </span>

                    </td>


                    <td
                        class="
                        ${quantityClass}
                        "
                    >

                        ${quantitySymbol}

                        ${movement.quantity}

                    </td>


                    <td>

                        ${

                            movement.receiver

                            ||

                            "-"

                        }

                    </td>


                    <td>

                        ${

                            movement.userName

                            ||

                            "غير معروف"

                        }

                    </td>


                    <td>

                        ${

                            movement.notes

                            ||

                            "-"

                        }

                    </td>

                </tr>

            `;

        }

    );

}


// ========================================
// تحديث الإحصائيات
// ========================================

function updateStatistics() {

    let totalIn = 0;

    let totalOut = 0;


    movements.forEach(

        function(
            movement
        ) {

            if (

                movement.type
                ===
                "in"

            ) {

                totalIn +=

                Number(
                    movement.quantity
                );

            }

            else {

                totalOut +=

                Number(
                    movement.quantity
                );

            }

        }

    );


    document
    .getElementById(
        "totalMovements"
    )
    .textContent =

    movements.length;


    document
    .getElementById(
        "totalIn"
    )
    .textContent =

    totalIn;


    document
    .getElementById(
        "totalOut"
    )
    .textContent =

    totalOut;

}


// ========================================
// تسجيل حركة جديدة
// ========================================

document
.getElementById(
    "movementForm"
)
.addEventListener(

    "submit",

    function(
        event
    ) {

        event.preventDefault();


        const productCode =

        document
        .getElementById(
            "movementProduct"
        )
        .value;


        const type =

        document
        .getElementById(
            "movementType"
        )
        .value;


        const quantity =

        Number(

            document
            .getElementById(
                "movementQuantity"
            )
            .value

        );


        const date =

        document
        .getElementById(
            "movementDate"
        )
        .value;


        const time =

        document
        .getElementById(
            "movementTime"
        )
        .value;


        const receiver =

        document
        .getElementById(
            "movementReceiver"
        )
        .value
        .trim();


        const notes =

        document
        .getElementById(
            "movementNotes"
        )
        .value
        .trim();


        // التأكد من اختيار صنف

        if (

            productCode
            ===
            ""

        ) {

            alert(

                "❌ اختر الصنف أولًا"

            );

            return;

        }


        // التأكد من الكمية

        if (

            quantity
            <=
            0

            ||

            Number.isNaN(
                quantity
            )

        ) {

            alert(

                "❌ أدخل كمية صحيحة"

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

                    item.code
                    ===
                    productCode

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


        // ====================================
        // التوريد
        // ====================================

        if (

            type
            ===
            "in"

        ) {

            product.quantity =

            Number(
                product.quantity
            )

            +

            quantity;

        }


        // ====================================
        // الصرف
        // ====================================

        else {

            if (

                Number(
                    product.quantity
                )

                <

                quantity

            ) {

                alert(

                    `❌ الرصيد غير كافٍ

                    الرصيد الحالي:

                    ${product.quantity}`

                );

                return;

            }


            product.quantity =

            Number(
                product.quantity
            )

            -

            quantity;

        }


        // ====================================
        // إنشاء سجل الحركة
        // ====================================

        const newMovement = {

            id:

            createMovementId(),


            productCode:

            product.code,


            productName:

            product.name,


            type:

            type,


            quantity:

            quantity,


            date:

            date,


            time:

            time,


            receiver:

            receiver,


            notes:

            notes,


            userName:

            currentUser.name,


            userRole:

            currentUser.role


        };


        // إضافة الحركة

        movements.push(

            newMovement

        );


        // حفظ البيانات

        saveProducts();

        saveMovements();


        // تحديث الصفحة

        displayMovements();

        updateStatistics();

        loadProductsInSelect();


        // إعادة ضبط النموذج

        event.target.reset();


        // إعادة التاريخ والوقت

        setCurrentDateAndTime();


        alert(

            "تم تسجيل الحركة بنجاح ✅"

        );

    }

);


// ========================================
// البحث والفلترة
// ========================================

function filterMovements() {

    const searchValue =

    document
    .getElementById(
        "searchMovement"
    )
    .value
    .trim()
    .toLowerCase();


    const selectedType =

    document
    .getElementById(
        "filterType"
    )
    .value;


    const fromDate =

    document
    .getElementById(
        "filterFromDate"
    )
    .value;


    const toDate =

    document
    .getElementById(
        "filterToDate"
    )
    .value;


    const filteredMovements =

    movements.filter(

        function(
            movement
        ) {

            const searchableText =

            `

                ${movement.productCode}

                ${movement.productName}

                ${movement.receiver || ""}

                ${movement.userName || ""}

                ${movement.notes || ""}

            `

            .toLowerCase();


            const matchesSearch =

            searchableText.includes(

                searchValue

            );


            const matchesType =

            selectedType
            ===
            "all"

            ||

            movement.type
            ===
            selectedType;


            const matchesFromDate =

            fromDate
            ===
            ""

            ||

            movement.date
            >=
            fromDate;


            const matchesToDate =

            toDate
            ===
            ""

            ||

            movement.date
            <=
            toDate;


            return (

                matchesSearch

                &&

                matchesType

                &&

                matchesFromDate

                &&

                matchesToDate

            );

        }

    );


    displayMovements(

        filteredMovements

    );

}


// ========================================
// تشغيل البحث
// ========================================

document
.getElementById(
    "searchMovement"
)
.addEventListener(

    "input",

    filterMovements

);


document
.getElementById(
    "filterType"
)
.addEventListener(

    "change",

    filterMovements

);


document
.getElementById(
    "filterFromDate"
)
.addEventListener(

    "change",

    filterMovements

);


document
.getElementById(
    "filterToDate"
)
.addEventListener(

    "change",

    filterMovements

);


// ========================================
// مسح الفلاتر
// ========================================

document
.getElementById(
    "clearFilters"
)
.addEventListener(

    "click",

    function() {

        document
        .getElementById(
            "searchMovement"
        )
        .value = "";


        document
        .getElementById(
            "filterType"
        )
        .value = "all";


        document
        .getElementById(
            "filterFromDate"
        )
        .value = "";


        document
        .getElementById(
            "filterToDate"
        )
        .value = "";


        displayMovements();

    }

);


// ========================================
// تشغيل الصفحة
// ========================================

setCurrentDateAndTime();

loadProductsInSelect();

displayMovements();

updateStatistics();