// ========================================
// شاشة تشغيل نظام DR Khaled Auto Glass
// ========================================


// إنشاء مستخدم تلقائي

const currentUser = {

    name:

    "مدير النظام",


    role:

    "admin"

};


// حفظ المستخدم

localStorage.setItem(

    "currentUser",

    JSON.stringify(
        currentUser
    )

);


// ========================================
// عناصر التحميل
// ========================================

const progressBar =

document.getElementById(
    "progressBar"
);


const loadingPercentage =

document.getElementById(
    "loadingPercentage"
);


// ========================================
// بدء التحميل تلقائيًا
// ========================================

let progress = 0;


const loadingInterval =

setInterval(

    function() {

        progress += 1;


        progressBar.style.width =

        progress + "%";


        loadingPercentage.textContent =

        progress + "%";


        // عند وصول التحميل إلى 100%

        if (
            progress >= 100
        ) {

            clearInterval(

                loadingInterval

            );


            // الانتظار لحظة بسيطة
            // حتى يظهر 100%

            setTimeout(

                function() {

                    window.location.href =

                    "dashboard.html";

                },

                300

            );

        }

    },

    50

);