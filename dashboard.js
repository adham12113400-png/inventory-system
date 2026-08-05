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
    "welcomeUser"
)
.textContent =

currentUser.name;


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


/* ========================================
جلب بيانات المخزون القديمة
======================================== */

let products = JSON.parse(

    localStorage.getItem(
        "inventoryProducts"
    )

) || [];


let movements = JSON.parse(

    localStorage.getItem(
        "inventoryMovements"
    )

) || [];


/* ========================================
حساب الإحصائيات
======================================== */

let totalQuantity = 0;

let lowStock = 0;


products.forEach(

    function(product) {

        totalQuantity +=

        Number(
            product.quantity
        );


        if (

            Number(
                product.quantity
            )

            <=

            5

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
    "totalMovements"
)
.textContent =

movements.length;


/* ========================================
عرض آخر 5 حركات
======================================== */

const recentMovements =

document.getElementById(
    "recentMovements"
);


if (
    movements.length === 0
) {

    recentMovements.innerHTML = `

        <tr>

            <td
                colspan="5"
                class="empty-row"
            >

                لا توجد حركات مسجلة حتى الآن

            </td>

        </tr>

    `;

}


else {

    const latestMovements =

    movements
    .slice()
    .reverse()
    .slice(
        0,
        5
    );


    latestMovements.forEach(

        function(movement) {

            recentMovements.innerHTML += `

                <tr>

                    <td>

                        ${movement.name}

                    </td>


                    <td>

                        ${movement.type}

                    </td>


                    <td>

                        ${movement.quantity}

                    </td>


                    <td>

                        ${movement.date}

                    </td>


                    <td>

                        ${movement.receiver}

                    </td>

                </tr>

            `;

        }

    );

}


/* ========================================
عرض التاريخ الحالي
======================================== */

const today = new Date();


document
.getElementById(
    "currentDate"
)
.textContent =

today.toLocaleDateString(

    "ar-EG",

    {

        year:

        "numeric",

        month:

        "long",

        day:

        "numeric"

    }

);


/* ========================================
تسجيل الخروج
======================================== */

document
.getElementById(
    "logoutButton"
)
.addEventListener(

    "click",

    function() {

        const confirmation =

        confirm(
            "هل تريد تسجيل الخروج؟"
        );


        if (
            confirmation
        ) {

            localStorage.removeItem(

                "currentUser"

            );


            window.location.href =

            "login.html";

        }

    }

);