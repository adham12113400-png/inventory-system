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
// جلب الأصناف
// ========================================

let products = JSON.parse(

    localStorage.getItem(
        "inventoryProducts"
    )

) || [];


// ========================================
// جلب حركات المخزون
// ========================================

let movements = JSON.parse(

    localStorage.getItem(
        "inventoryMovements"
    )

) || [];


// ========================================
// تحديث الإحصائيات العامة
// ========================================

function updateGeneralStatistics() {

    let totalQuantity = 0;

    let lowStock = 0;

    let outOfStock = 0;


    products.forEach(

        function(
            product
        ) {

            const quantity =

            Number(
                product.quantity
            );


            totalQuantity +=

            quantity;


            if (
                quantity === 0
            ) {

                outOfStock++;

            }


            else if (
                quantity <= 5
            ) {

                lowStock++;

            }

        }

    );


    document
    .getElementById(
        "totalProducts"
    )
    .textContent =

    products.length;


    document
    .getElementById(
        "totalQuantity"
    )
    .textContent =

    totalQuantity;


    document
    .getElementById(
        "lowStock"
    )
    .textContent =

    lowStock;


    document
    .getElementById(
        "outOfStock"
    )
    .textContent =

    outOfStock;

}


// ========================================
// تحديث ملخص الحركات
// ========================================

function updateMovementSummary() {

    let totalIn = 0;

    let totalOut = 0;


    movements.forEach(

        function(
            movement
        ) {

            const quantity =

            Number(
                movement.quantity
            );


            if (
                movement.type
                ===
                "in"
            ) {

                totalIn +=

                quantity;

            }


            else if (
                movement.type
                ===
                "out"
            ) {

                totalOut +=

                quantity;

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
// تحديد حالة الصنف
// ========================================

function getProductStatus(
    quantity
) {

    quantity = Number(
        quantity
    );


    if (
        quantity === 0
    ) {

        return `

            <span
                class="
                status
                status-empty
                "
            >

                ❌ نافد

            </span>

        `;

    }


    return `

        <span
            class="
            status
            status-low
            "
        >

            ⚠️ منخفض

        </span>

    `;

}


// ========================================
// عرض الأصناف منخفضة المخزون
// ========================================

function displayLowStockProducts() {

    const table =

    document.getElementById(
        "lowStockTable"
    );


    table.innerHTML = "";


    const lowProducts =

    products.filter(

        function(
            product
        ) {

            return (

                Number(
                    product.quantity
                )

                <=

                5

            );

        }

    );


    document
    .getElementById(
        "lowProductsCount"
    )
    .textContent =

    lowProducts.length;


    if (
        lowProducts.length === 0
    ) {

        table.innerHTML = `

            <tr>

                <td
                    colspan="5"
                    class="empty-row"
                >

                    ✅ لا توجد أصناف منخفضة حاليًا

                </td>

            </tr>

        `;

        return;

    }


    lowProducts.forEach(

        function(
            product
        ) {

            table.innerHTML += `

                <tr>

                    <td>

                        ${product.code}

                    </td>


                    <td>

                        ${product.name}

                    </td>


                    <td>

                        ${

                            product.origin

                            ||

                            "-"

                        }

                    </td>


                    <td>

                        ${product.quantity}

                    </td>


                    <td>

                        ${getProductStatus(
                            product.quantity
                        )}

                    </td>

                </tr>

            `;

        }

    );

}


// ========================================
// عرض تقرير الحركات
// ========================================

function displayReportMovements(

    movementsToDisplay

) {

    const table =

    document.getElementById(
        "reportMovementsTable"
    );


    table.innerHTML = "";


    document
    .getElementById(
        "reportMovementsCount"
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
                    colspan="8"
                    class="empty-row"
                >

                    📋 لا توجد حركات داخل الفترة المحددة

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


            const symbol =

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

                        -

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

                        ${symbol}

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

                </tr>

            `;

        }

    );

}


// ========================================
// تحديث ملخص الفترة
// ========================================

function updatePeriodSummary(

    filteredMovements

) {

    let totalIn = 0;

    let totalOut = 0;


    filteredMovements.forEach(

        function(
            movement
        ) {

            const quantity =

            Number(
                movement.quantity
            );


            if (
                movement.type
                ===
                "in"
            ) {

                totalIn +=

                quantity;

            }


            else if (
                movement.type
                ===
                "out"
            ) {

                totalOut +=

                quantity;

            }

        }

    );


    const netChange =

    totalIn

    -

    totalOut;


    document
    .getElementById(
        "periodMovements"
    )
    .textContent =

    filteredMovements.length;


    document
    .getElementById(
        "periodIn"
    )
    .textContent =

    totalIn;


    document
    .getElementById(
        "periodOut"
    )
    .textContent =

    totalOut;


    const netChangeElement =

    document.getElementById(
        "netChange"
    );


    if (
        netChange > 0
    ) {

        netChangeElement.textContent =

        `+${netChange}`;

    }


    else {

        netChangeElement.textContent =

        netChange;

    }

}


// ========================================
// إنشاء تقرير حسب التاريخ
// ========================================

function generateReport() {

    const fromDate =

    document
    .getElementById(
        "reportFromDate"
    )
    .value;


    const toDate =

    document
    .getElementById(
        "reportToDate"
    )
    .value;


    if (

        fromDate !== ""

        &&

        toDate !== ""

        &&

        fromDate > toDate

    ) {

        alert(

            "❌ تاريخ البداية لا يمكن أن يكون بعد تاريخ النهاية"

        );

        return;

    }


    const filteredMovements =

    movements.filter(

        function(
            movement
        ) {

            const afterStart =

            fromDate === ""

            ||

            movement.date
            >=
            fromDate;


            const beforeEnd =

            toDate === ""

            ||

            movement.date
            <=
            toDate;


            return (

                afterStart

                &&

                beforeEnd

            );

        }

    );


    displayReportMovements(

        filteredMovements

    );


    updatePeriodSummary(

        filteredMovements

    );

}


// ========================================
// زر إنشاء التقرير
// ========================================

document
.getElementById(
    "generateReport"
)
.addEventListener(

    "click",

    generateReport

);


// ========================================
// عرض كل البيانات
// ========================================

document
.getElementById(
    "showAllReports"
)
.addEventListener(

    "click",

    function() {

        document
        .getElementById(
            "reportFromDate"
        )
        .value = "";


        document
        .getElementById(
            "reportToDate"
        )
        .value = "";


        displayReportMovements(

            movements

        );


        updatePeriodSummary(

            movements

        );

    }

);


// ========================================
// طباعة التقرير
// ========================================

document
.getElementById(
    "printReport"
)
.addEventListener(

    "click",

    function() {

        window.print();

    }

);


// ========================================
// تشغيل الصفحة
// ========================================

updateGeneralStatistics();

updateMovementSummary();

displayLowStockProducts();

displayReportMovements(

    movements

);

updatePeriodSummary(

    movements

);