// ========================================
// التحقق من تسجيل الدخول
// ========================================

const currentUser = JSON.parse(

    localStorage.getItem(
        "currentUser"
    )

);


// إذا لم يكن المستخدم مسجلًا

if (
    !currentUser
) {

    window.location.href =
    "login.html";

}


// ========================================
// منع الموظف من دخول الإعدادات
// ========================================

if (
    currentUser.role
    !==
    "admin"
) {

    alert(
        "⛔ ليس لديك صلاحية للدخول إلى إعدادات النظام"
    );

    window.location.href =
    "dashboard.html";

}


// ========================================
// عرض بيانات المستخدم الحالي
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

"مسؤول النظام";


// ========================================
// الإعدادات الافتراضية
// ========================================

const defaultSettings = {

    companyName:

    "اسم الشركة",


    systemName:

    "نظام إدارة المخزون",


    lowStockLimit:

    5,


    currency:

    "EGP"

};


// ========================================
// جلب إعدادات النظام
// ========================================

let systemSettings =

JSON.parse(

    localStorage.getItem(
        "systemSettings"
    )

)

||

defaultSettings;


// ========================================
// جلب المستخدمين
// ========================================

let users =

JSON.parse(

    localStorage.getItem(
        "systemUsers"
    )

)

||

[];


// ========================================
// إنشاء مدير افتراضي عند أول تشغيل
// ========================================

if (
    users.length === 0
) {

    users.push({

        id:

        Date.now(),


        name:

        "مدير النظام",


        username:

        "admin",


        password:

        "admin123",


        role:

        "admin"

    });


    localStorage.setItem(

        "systemUsers",

        JSON.stringify(
            users
        )

    );

}


// ========================================
// حفظ الإعدادات
// ========================================

function saveSystemSettings() {

    localStorage.setItem(

        "systemSettings",

        JSON.stringify(
            systemSettings
        )

    );

}


// ========================================
// حفظ المستخدمين
// ========================================

function saveUsers() {

    localStorage.setItem(

        "systemUsers",

        JSON.stringify(
            users
        )

    );

}


// ========================================
// تحميل الإعدادات داخل الحقول
// ========================================

function loadSystemSettings() {

    document
    .getElementById(
        "companyName"
    )
    .value =

    systemSettings.companyName;


    document
    .getElementById(
        "systemName"
    )
    .value =

    systemSettings.systemName;


    document
    .getElementById(
        "lowStockLimit"
    )
    .value =

    systemSettings.lowStockLimit;


    document
    .getElementById(
        "systemCurrency"
    )
    .value =

    systemSettings.currency;


    document
    .getElementById(
        "sidebarSystemName"
    )
    .textContent =

    systemSettings.systemName;

}


// ========================================
// حفظ بيانات الشركة والنظام
// ========================================

document
.getElementById(
    "systemSettingsForm"
)
.addEventListener(

    "submit",

    function(
        event
    ) {

        event.preventDefault();


        const companyName =

        document
        .getElementById(
            "companyName"
        )
        .value
        .trim();


        const systemName =

        document
        .getElementById(
            "systemName"
        )
        .value
        .trim();


        const lowStockLimit =

        Number(

            document
            .getElementById(
                "lowStockLimit"
            )
            .value

        );


        const currency =

        document
        .getElementById(
            "systemCurrency"
        )
        .value;


        if (
            companyName === ""
        ) {

            alert(
                "⚠️ أدخل اسم الشركة"
            );

            return;

        }


        if (
            systemName === ""
        ) {

            alert(
                "⚠️ أدخل اسم النظام"
            );

            return;

        }


        if (
            lowStockLimit < 0
        ) {

            alert(
                "⚠️ أدخل حد مخزون صحيح"
            );

            return;

        }


        systemSettings = {

            companyName:

            companyName,


            systemName:

            systemName,


            lowStockLimit:

            lowStockLimit,


            currency:

            currency

        };


        saveSystemSettings();


        document
        .getElementById(
            "sidebarSystemName"
        )
        .textContent =

        systemName;


        alert(
            "✅ تم حفظ إعدادات النظام بنجاح"
        );

    }

);


// ========================================
// إضافة مستخدم جديد
// ========================================

document
.getElementById(
    "userForm"
)
.addEventListener(

    "submit",

    function(
        event
    ) {

        event.preventDefault();


        const name =

        document
        .getElementById(
            "userName"
        )
        .value
        .trim();


        const username =

        document
        .getElementById(
            "username"
        )
        .value
        .trim()
        .toLowerCase();


        const password =

        document
        .getElementById(
            "userPassword"
        )
        .value;


        const role =

        document
        .getElementById(
            "userRole"
        )
        .value;


        if (
            name === ""
        ) {

            alert(
                "⚠️ أدخل اسم الموظف"
            );

            return;

        }


        if (
            username === ""
        ) {

            alert(
                "⚠️ أدخل اسم المستخدم"
            );

            return;

        }


        if (
            password.length < 4
        ) {

            alert(
                "⚠️ كلمة المرور يجب أن تكون 4 أحرف أو أكثر"
            );

            return;

        }


        const existingUser =

        users.find(

            function(
                user
            ) {

                return (

                    user.username

                    ===

                    username

                );

            }

        );


        if (
            existingUser
        ) {

            alert(
                "❌ اسم المستخدم موجود بالفعل"
            );

            return;

        }


        users.push({

            id:

            Date.now(),


            name:

            name,


            username:

            username,


            password:

            password,


            role:

            role

        });


        saveUsers();


        displayUsers();


        event.target.reset();


        alert(
            "✅ تم إضافة المستخدم بنجاح"
        );

    }

);


// ========================================
// عرض المستخدمين
// ========================================

function displayUsers() {

    const usersTable =

    document.getElementById(
        "usersTable"
    );


    usersTable.innerHTML = "";


    document
    .getElementById(
        "usersCount"
    )
    .textContent =

    users.length;


    if (
        users.length === 0
    ) {

        usersTable.innerHTML = `

            <tr>

                <td
                    colspan="4"
                    class="empty-row"
                >

                    👥 لا يوجد مستخدمون

                </td>

            </tr>

        `;

        return;

    }


    users.forEach(

        function(
            user
        ) {

            const roleText =

            user.role
            ===
            "admin"

            ?

            "مدير النظام"

            :

            "موظف";


            const roleClass =

            user.role
            ===
            "admin"

            ?

            "admin-role"

            :

            "employee-role";


            usersTable.innerHTML += `

                <tr>

                    <td>

                        ${user.name}

                    </td>


                    <td>

                        ${user.username}

                    </td>


                    <td>

                        <span
                            class="
                            role-badge
                            ${roleClass}
                            "
                        >

                            ${roleText}

                        </span>

                    </td>


                    <td>


                        <div
                            class="
                            action-buttons
                            "
                        >


                            <button

                                class="
                                edit-button
                                "

                                onclick="
                                editUser(
                                    ${user.id}
                                )
                                "

                            >

                                ✏️ تعديل

                            </button>



                            <button

                                class="
                                delete-user-button
                                "

                                onclick="
                                deleteUser(
                                    ${user.id}
                                )
                                "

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
// تعديل المستخدم
// ========================================

function editUser(
    userId
) {

    const user =

    users.find(

        function(
            item
        ) {

            return (

                item.id
                ===
                userId

            );

        }

    );


    if (
        !user
    ) {

        return;

    }


    const newName =

    prompt(

        "اكتب الاسم الجديد:",

        user.name

    );


    if (
        newName === null
    ) {

        return;

    }


    const newUsername =

    prompt(

        "اكتب اسم المستخدم الجديد:",

        user.username

    );


    if (
        newUsername === null
    ) {

        return;

    }


    const newPassword =

    prompt(

        "اكتب كلمة المرور الجديدة:",
        
        user.password

    );


    if (
        newPassword === null
    ) {

        return;

    }


    const newRole =

    prompt(

        "اكتب الصلاحية: admin أو employee",

        user.role

    );


    if (
        newRole === null
    ) {

        return;

    }


    const cleanName =

    newName.trim();


    const cleanUsername =

    newUsername
    .trim()
    .toLowerCase();


    const cleanRole =

    newRole
    .trim()
    .toLowerCase();


    if (
        cleanName === ""
    ) {

        alert(
            "⚠️ الاسم لا يمكن أن يكون فارغًا"
        );

        return;

    }


    if (
        cleanUsername === ""
    ) {

        alert(
            "⚠️ اسم المستخدم لا يمكن أن يكون فارغًا"
        );

        return;

    }


    if (
        newPassword.length < 4
    ) {

        alert(
            "⚠️ كلمة المرور يجب أن تكون 4 أحرف أو أكثر"
        );

        return;

    }


    if (

        cleanRole
        !==
        "admin"

        &&

        cleanRole
        !==
        "employee"

    ) {

        alert(
            "⚠️ الصلاحية يجب أن تكون admin أو employee"
        );

        return;

    }


    const duplicateUser =

    users.find(

        function(
            item
        ) {

            return (

                item.username
                ===
                cleanUsername

                &&

                item.id
                !==
                userId

            );

        }

    );


    if (
        duplicateUser
    ) {

        alert(
            "❌ اسم المستخدم مستخدم بالفعل"
        );

        return;

    }


    user.name =

    cleanName;


    user.username =

    cleanUsername;


    user.password =

    newPassword;


    user.role =

    cleanRole;


    saveUsers();


    displayUsers();


    alert(
        "✅ تم تعديل المستخدم بنجاح"
    );

}


// ========================================
// حذف مستخدم
// ========================================

function deleteUser(
    userId
) {

    const user =

    users.find(

        function(
            item
        ) {

            return (

                item.id
                ===
                userId

            );

        }

    );


    if (
        !user
    ) {

        return;

    }


    // منع حذف الحساب الحالي

    if (

        user.username

        ===

        currentUser.username

    ) {

        alert(
            "⛔ لا يمكنك حذف الحساب الذي تستخدمه حاليًا"
        );

        return;

    }


    // منع حذف آخر مدير

    if (
        user.role
        ===
        "admin"
    ) {

        const admins =

        users.filter(

            function(
                item
            ) {

                return (

                    item.role
                    ===
                    "admin"

                );

            }

        );


        if (
            admins.length <= 1
        ) {

            alert(
                "⛔ لا يمكن حذف آخر مدير في النظام"
            );

            return;

        }

    }


    const confirmation =

    confirm(

        `هل تريد حذف المستخدم: ${user.name} ؟`

    );


    if (
        !confirmation
    ) {

        return;

    }


    users =

    users.filter(

        function(
            item
        ) {

            return (

                item.id
                !==
                userId

            );

        }

    );


    saveUsers();


    displayUsers();


    alert(
        "✅ تم حذف المستخدم"
    );

}


// ========================================
// حذف بيانات المخزون
// ========================================

document
.getElementById(
    "deleteInventoryData"
)
.addEventListener(

    "click",

    function() {

        const firstConfirmation =

        confirm(

            "⚠️ سيتم حذف جميع الأصناف والحركات. هل تريد المتابعة؟"

        );


        if (
            !firstConfirmation
        ) {

            return;

        }


        const secondConfirmation =

        confirm(

            "❗ تأكيد نهائي: هل تريد حذف بيانات المخزون نهائيًا؟"

        );


        if (
            !secondConfirmation
        ) {

            return;

        }


        localStorage.removeItem(

            "inventoryProducts"

        );


        localStorage.removeItem(

            "inventoryMovements"

        );


        alert(

            "✅ تم حذف جميع بيانات المخزون"

        );

    }

);


// ========================================
// تشغيل الصفحة
// ========================================

loadSystemSettings();

displayUsers();