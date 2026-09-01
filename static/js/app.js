/* =========================================
   ACS HUB - JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* ================================
       ELEMENTS
    ================================= */

    const menuBtn = document.getElementById("menuBtn");
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("overlay");

    const notificationBtn = document.getElementById("notificationBtn");
    const notificationPanel = document.getElementById("notificationPanel");

    const profileBtn = document.getElementById("profileBtn");
    const profileMenu = document.getElementById("profileMenu");

    const searchInput = document.getElementById("searchInput");


    /* ================================
       MOBILE SIDEBAR
    ================================= */

    if (menuBtn) {

        menuBtn.addEventListener("click", () => {

            sidebar.classList.toggle("open");
            overlay.classList.toggle("show");

        });

    }


    if (overlay) {

        overlay.addEventListener("click", () => {

            sidebar.classList.remove("open");
            overlay.classList.remove("show");

        });

    }


    /* ================================
       NOTIFICATIONS
    ================================= */

    if (notificationBtn) {

        notificationBtn.addEventListener("click", (event) => {

            event.stopPropagation();

            notificationPanel.classList.toggle("show");

            profileMenu.classList.remove("show");

        });

    }


    /* ================================
       PROFILE MENU
    ================================= */

    if (profileBtn) {

        profileBtn.addEventListener("click", (event) => {

            event.stopPropagation();

            profileMenu.classList.toggle("show");

            notificationPanel.classList.remove("show");

        });

    }


    /* ================================
       CLOSE DROPDOWNS
    ================================= */

    document.addEventListener("click", (event) => {

        if (
            notificationPanel &&
            !notificationPanel.contains(event.target) &&
            event.target !== notificationBtn
        ) {

            notificationPanel.classList.remove("show");

        }


        if (
            profileMenu &&
            !profileMenu.contains(event.target) &&
            event.target !== profileBtn
        ) {

            profileMenu.classList.remove("show");

        }

    });


    /* ================================
       SEARCH
    ================================= */

    if (searchInput) {

        searchInput.addEventListener("input", () => {

            const searchTerm =
                searchInput.value.toLowerCase().trim();

            const items =
                document.querySelectorAll(".searchable");

            items.forEach((item) => {

                const text =
                    item.textContent.toLowerCase();

                if (text.includes(searchTerm)) {

                    item.style.display = "";

                } else {

                    item.style.display = "none";

                }

            });

        });

    }


    /* ================================
       CURRENT YEAR
    ================================= */

    const yearElements =
        document.querySelectorAll(".current-year");

    yearElements.forEach((element) => {

        element.textContent =
            new Date().getFullYear();

    });


    /* ================================
       SIDEBAR NAVIGATION
    ================================= */

    const navLinks =
        document.querySelectorAll(".nav-link");

    navLinks.forEach((link) => {

        link.addEventListener("click", () => {

            navLinks.forEach((item) => {

                item.classList.remove("active");

            });

            link.classList.add("active");


            // Close mobile sidebar
            if (window.innerWidth <= 850) {

                sidebar.classList.remove("open");
                overlay.classList.remove("show");

            }

        });

    });


    /* ================================
       EXPLORE HUB BUTTON
    ================================= */

    const exploreButton =
        document.querySelector(".primary-btn");

    if (exploreButton) {

        exploreButton.addEventListener("click", () => {

            const quickAccess =
                document.querySelector(".quick-actions-card");

            if (quickAccess) {

                quickAccess.scrollIntoView({
                    behavior: "smooth"
                });

            }

        });

    }


    /* ================================
       WINDOW RESIZE
    ================================= */

    window.addEventListener("resize", () => {

        if (window.innerWidth > 850) {

            sidebar.classList.remove("open");
            overlay.classList.remove("show");

        }

    });

});


/* =========================================================
   TIMETABLE DELETE MESSAGE
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const deleteForm =
        document.getElementById("deleteTimetableForm");

    const messageBox =
        document.getElementById("messageBox");


    if (!deleteForm || !messageBox) {
        return;
    }


    deleteForm.addEventListener("submit", function (event) {

        event.preventDefault();


        /* Show message */

        messageBox.classList.add("show");


        /* Wait 2 seconds before submitting */

        setTimeout(function () {

            deleteForm.submit();

        }, 2000);

    });

});


/* =====================================================
   ANNOUNCEMENT MODAL
===================================================== */

const announcementModal =
    document.getElementById("announcementModal");

const closeAnnouncementModal =
    document.getElementById("closeAnnouncementModal");

const closeAnnouncementBtn =
    document.getElementById("closeAnnouncementBtn");

const announcementModalOverlay =
    document.getElementById("announcementModalOverlay");

const announcementItems =
    document.querySelectorAll(".announcement-clickable");


const modalTitle =
    document.getElementById("modalTitle");

const modalMessage =
    document.getElementById("modalMessage");

const modalAuthor =
    document.getElementById("modalAuthor");

const modalDate =
    document.getElementById("modalDate");

const modalBadge =
    document.getElementById("modalBadge");

const modalIcon =
    document.getElementById("modalIcon");



/* OPEN ANNOUNCEMENT */

announcementItems.forEach(function (announcement) {

    announcement.addEventListener("click", function () {

        const title =
            announcement.dataset.title;

        const message =
            announcement.dataset.message;

        const author =
            announcement.dataset.author;

        const date =
            announcement.dataset.date;

        const important =
            announcement.dataset.important === "true";


        /* Fill modal */

        modalTitle.textContent = title;

        modalMessage.textContent = message;

        modalAuthor.textContent = author;

        modalDate.textContent = date;


        /* Important announcement */

        if (important) {

            modalBadge.textContent =
                "Important Announcement";

            modalBadge.classList.add("important");

            modalIcon.classList.add("important");

            modalIcon.innerHTML =
                '<i class="fa-solid fa-triangle-exclamation"></i>';

        }

        else {

            modalBadge.textContent =
                "Announcement";

            modalBadge.classList.remove("important");

            modalIcon.classList.remove("important");

            modalIcon.innerHTML =
                '<i class="fa-solid fa-bullhorn"></i>';

        }


        /* Show modal */

        announcementModal.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});



/* CLOSE FUNCTION */

function closeAnnouncement() {

    announcementModal.classList.remove("active");

    document.body.style.overflow = "";

}



/* CLOSE BUTTON */

if (closeAnnouncementModal) {

    closeAnnouncementModal.addEventListener(
        "click",
        closeAnnouncement
    );

}


if (closeAnnouncementBtn) {

    closeAnnouncementBtn.addEventListener(
        "click",
        closeAnnouncement
    );

}


if (announcementModalOverlay) {

    announcementModalOverlay.addEventListener(
        "click",
        closeAnnouncement
    );

}



/* CLOSE WITH ESCAPE */

document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Escape" &&
            announcementModal.classList.contains("active")
        ) {

            closeAnnouncement();

        }

    }
);


/* =====================================================
   ASSIGNMENT MODAL
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const assignmentModal =
        document.getElementById("assignmentModal");

    const modalClose =
        document.getElementById("assignmentModalClose");

    const modalCancel =
        document.getElementById("assignmentModalCancel");

    const modalTitle =
        document.getElementById("modalAssignmentTitle");

    const modalCourse =
        document.getElementById("modalAssignmentCourse");

    const modalLecturer =
        document.getElementById("modalAssignmentLecturer");

    const modalDue =
        document.getElementById("modalAssignmentDue");

    const modalDescription =
        document.getElementById("modalAssignmentDescription");

    const modalAttachment =
        document.getElementById("modalAssignmentAttachment");

    const modalAttachmentLink =
        document.getElementById("modalAttachmentLink");


    const assignments =
        document.querySelectorAll(".assignment-clickable");


    /* OPEN MODAL */

    assignments.forEach(function (assignment) {

        assignment.addEventListener("click", function (event) {

            /*
             * Don't open the modal if the user
             * clicked an actual link.
             */

            if (
                event.target.closest("a")
            ) {
                return;
            }


            modalTitle.textContent =
                assignment.dataset.title || "Assignment";


            modalCourse.textContent =
                assignment.dataset.course || "Not provided";


            modalLecturer.textContent =
                assignment.dataset.lecturer || "Not provided";


            modalDue.textContent =
                assignment.dataset.due || "Not provided";


            modalDescription.textContent =
                assignment.dataset.description ||
                "No description provided.";


            /* ATTACHMENT */

            const attachment =
                assignment.dataset.attachment;


            if (attachment) {

                modalAttachment.style.display = "block";

                modalAttachmentLink.href =
                    attachment;

            } else {

                modalAttachment.style.display = "none";

                modalAttachmentLink.href = "#";

            }


            /* SHOW */

            assignmentModal.classList.add("show");

            document.body.style.overflow = "hidden";

        });

    });


    /* CLOSE FUNCTION */

    function closeAssignmentModal() {

        assignmentModal.classList.remove("show");

        document.body.style.overflow = "";

    }


    /* CLOSE BUTTON */

    if (modalClose) {

        modalClose.addEventListener(
            "click",
            closeAssignmentModal
        );

    }


    /* CANCEL BUTTON */

    if (modalCancel) {

        modalCancel.addEventListener(
            "click",
            closeAssignmentModal
        );

    }


    /* CLICK OUTSIDE */

    if (assignmentModal) {

        assignmentModal.addEventListener(
            "click",
            function (event) {

                if (
                    event.target === assignmentModal
                ) {

                    closeAssignmentModal();

                }

            }
        );

    }


    /* ESCAPE KEY */

    document.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Escape" &&
                assignmentModal.classList.contains("show")
            ) {

                closeAssignmentModal();

            }

        }
    );

});


/* =====================================================
   ANNOUNCEMENT POPUP
===================================================== */

function openAnnouncementModal(title, message, author, date, important) {

    const modal = document.getElementById("announcementModal");

    const modalTitle = document.getElementById("announcementModalTitle");

    const modalMessage = document.getElementById("announcementModalMessage");

    const modalAuthor = document.getElementById("announcementModalAuthor");

    const modalDate = document.getElementById("announcementModalDate");

    const modalStatus = document.getElementById("announcementModalStatus");

    const modalIcon = document.getElementById("announcementModalIcon");


    if (!modal) {
        console.error("Announcement modal not found.");
        return;
    }


    modalTitle.textContent = title;

    modalMessage.textContent = message;

    modalAuthor.textContent = author;

    modalDate.textContent = date;


    /* Important announcement */

    if (important === true) {

        modalStatus.style.display = "inline-block";

        modalIcon.classList.add("important");

        modalIcon.innerHTML =
            '<i class="fa-solid fa-triangle-exclamation"></i>';

    } else {

        modalStatus.style.display = "none";

        modalIcon.classList.remove("important");

        modalIcon.innerHTML =
            '<i class="fa-solid fa-bullhorn"></i>';

    }


    /* Show modal */

    modal.classList.add("show");

    document.body.classList.add("modal-open");

}


/* =====================================================
   CLOSE ANNOUNCEMENT POPUP
===================================================== */

function closeAnnouncementModal(event) {

    /*
       If the user clicks inside the modal card,
       don't close it.
    */

    if (
        event &&
        event.target &&
        event.target.id !== "announcementModal"
    ) {

        return;

    }


    const modal = document.getElementById("announcementModal");

    if (!modal) {
        return;
    }


    modal.classList.remove("show");

    document.body.classList.remove("modal-open");

}


/* =====================================================
   ESC KEY
===================================================== */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeAnnouncementModal();

    }

});

/* =====================================================
   ASSIGNMENT MODAL
===================================================== */

function openAssignmentModal(
    title,
    course,
    description,
    deadline,
    lecturer,
    attachment
) {

    const modal = document.getElementById("assignmentModal");

    if (!modal) {
        return;
    }


    // Fill assignment information

    document.getElementById("modalAssignmentTitle").textContent =
        title;

    document.getElementById("modalAssignmentCourse").textContent =
        course;

    document.getElementById("modalAssignmentDescription").textContent =
        description;

    document.getElementById("modalAssignmentDeadline").textContent =
        deadline;

    document.getElementById("modalAssignmentLecturer").textContent =
        lecturer;


    // Attachment

    const attachmentContainer =
        document.getElementById("modalAssignmentAttachment");

    const attachmentLink =
        document.getElementById("modalAttachmentLink");


    if (attachment && attachment.trim() !== "") {

        attachmentLink.href = attachment;

        attachmentContainer.style.display = "block";

    } else {

        attachmentContainer.style.display = "none";

    }


    // Show modal

    modal.classList.add("show");

    document.body.classList.add("modal-open");
}



/* =====================================================
   CLOSE ASSIGNMENT MODAL
===================================================== */

function closeAssignmentModal() {

    const modal =
        document.getElementById("assignmentModal");

    if (!modal) {
        return;
    }


    modal.classList.remove("show");

    document.body.classList.remove("modal-open");
}



/* =====================================================
   CLOSE WHEN CLICKING OUTSIDE
===================================================== */

document.addEventListener("click", function(event) {

    const modal =
        document.getElementById("assignmentModal");

    if (!modal) {
        return;
    }


    if (event.target === modal) {

        closeAssignmentModal();

    }

});



/* =====================================================
   CLOSE WITH ESCAPE KEY
===================================================== */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeAssignmentModal();

    }

});


/* =====================================================
   ASSIGNMENT MODAL
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const assignmentModal =
        document.getElementById("assignmentModal");

    const closeButton =
        document.getElementById("assignmentModalClose");

    if (!assignmentModal) {
        return;
    }


    const assignments =
        document.querySelectorAll(".assignment-clickable");


    assignments.forEach(function (assignment) {

        assignment.addEventListener("click", function () {

            const title =
                assignment.dataset.title || "Assignment";

            const course =
                assignment.dataset.course || "Not specified";

            const description =
                assignment.dataset.description || "No description provided.";

            const due =
                assignment.dataset.due || "Not specified";

            const lecturer =
                assignment.dataset.lecturer || "Not specified";

            const attachment =
                assignment.dataset.attachment || "";


            document.getElementById(
                "modalAssignmentTitle"
            ).textContent = title;


            document.getElementById(
                "modalAssignmentCourse"
            ).textContent = course;


            document.getElementById(
                "modalAssignmentDescription"
            ).textContent = description;


            document.getElementById(
                "modalAssignmentDue"
            ).textContent = due;


            document.getElementById(
                "modalAssignmentLecturer"
            ).textContent = lecturer;


            const attachmentBox =
                document.getElementById(
                    "modalAssignmentAttachment"
                );

            const attachmentLink =
                document.getElementById(
                    "modalAttachmentLink"
                );


            if (attachment) {

                attachmentLink.href = attachment;

                attachmentBox.style.display = "block";

            } else {

                attachmentBox.style.display = "none";

            }


            assignmentModal.classList.add("show");

            document.body.classList.add("modal-open");

        });

    });



    /* CLOSE BUTTON */

    if (closeButton) {

        closeButton.addEventListener("click", function () {

            closeAssignmentModal();

        });

    }



    /* CLICK OUTSIDE */

    assignmentModal.addEventListener("click", function (event) {

        if (event.target === assignmentModal) {

            closeAssignmentModal();

        }

    });



    /* ESCAPE KEY */

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            closeAssignmentModal();

        }

    });



    function closeAssignmentModal() {

        assignmentModal.classList.remove("show");

        document.body.classList.remove("modal-open");

    }

});


document.addEventListener("DOMContentLoaded", function () {

    /* =====================================================
       PROFILE DROPDOWN
    ===================================================== */

    const profileBtn = document.getElementById("profileBtn");
    const profileMenu = document.getElementById("profileMenu");

    if (profileBtn && profileMenu) {

        profileBtn.addEventListener("click", function (event) {

            event.stopPropagation();

            profileMenu.classList.toggle("show");

        });


        // Prevent clicks inside the menu from closing it
        profileMenu.addEventListener("click", function (event) {

            event.stopPropagation();

        });


        // Close when clicking anywhere else
        document.addEventListener("click", function () {

            profileMenu.classList.remove("show");

        });

    }



    /* =====================================================
       NOTIFICATION DROPDOWN
    ===================================================== */

    const notificationBtn =
        document.getElementById("notificationBtn");

    const notificationPanel =
        document.getElementById("notificationPanel");


    if (notificationBtn && notificationPanel) {

        notificationBtn.addEventListener("click", function (event) {

            event.stopPropagation();

            notificationPanel.classList.toggle("show");

        });


        notificationPanel.addEventListener("click", function (event) {

            event.stopPropagation();

        });

    }



    /* =====================================================
       CLOSE DROPDOWNS WHEN CLICKING OUTSIDE
    ===================================================== */

    document.addEventListener("click", function () {

        if (profileMenu) {
            profileMenu.classList.remove("show");
        }

        if (notificationPanel) {
            notificationPanel.classList.remove("show");
        }

    });



    /* =====================================================
       MOBILE SIDEBAR
    ===================================================== */

    const menuBtn =
        document.getElementById("menuBtn");

    const sidebar =
        document.getElementById("sidebar");

    const overlay =
        document.getElementById("overlay");


    if (menuBtn && sidebar) {

        menuBtn.addEventListener("click", function () {

            sidebar.classList.toggle("open");

            if (overlay) {
                overlay.classList.toggle("show");
            }

        });

    }


    if (overlay) {

        overlay.addEventListener("click", function () {

            sidebar.classList.remove("open");

            overlay.classList.remove("show");

        });

    }



    /* =====================================================
       SEARCH
    ===================================================== */

    const searchInput =
        document.getElementById("searchInput");


    if (searchInput) {

        searchInput.addEventListener("input", function () {

            const searchValue =
                this.value.toLowerCase().trim();

            const searchableItems =
                document.querySelectorAll(".searchable");


            searchableItems.forEach(function (item) {

                const text =
                    item.textContent.toLowerCase();

                if (text.includes(searchValue)) {

                    item.style.display = "";

                } else {

                    item.style.display = "none";

                }

            });

        });

    }



    /* =====================================================
       CURRENT YEAR
    ===================================================== */

    const yearElements =
        document.querySelectorAll(".current-year");


    yearElements.forEach(function (element) {

        element.textContent =
            new Date().getFullYear();

    });

});

document.addEventListener("DOMContentLoaded", function () {

    // ================================
    // MOBILE SIDEBAR
    // ================================

    const menuBtn = document.getElementById("menuBtn");
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("overlay");

    function openSidebar() {
        if (sidebar) {
            sidebar.classList.add("mobile-open");
        }

        if (overlay) {
            overlay.classList.add("active");
        }

        document.body.classList.add("sidebar-open");
    }

    function closeSidebar() {
        if (sidebar) {
            sidebar.classList.remove("mobile-open");
        }

        if (overlay) {
            overlay.classList.remove("active");
        }

        document.body.classList.remove("sidebar-open");
    }

    // Open sidebar
    if (menuBtn) {
        menuBtn.addEventListener("click", function (event) {
            event.stopPropagation();
            openSidebar();
        });
    }

    // Close when overlay is clicked
    if (overlay) {
        overlay.addEventListener("click", function () {
            closeSidebar();
        });
    }

    // Close sidebar when a navigation link is clicked
    if (sidebar) {
        const navLinks = sidebar.querySelectorAll("a");

        navLinks.forEach(function (link) {
            link.addEventListener("click", function () {
                if (window.innerWidth <= 768) {
                    closeSidebar();
                }
            });
        });
    }

    // Close sidebar when screen becomes desktop
    window.addEventListener("resize", function () {
        if (window.innerWidth > 768) {
            closeSidebar();
        }
    });


    // ================================
    // PROFILE DROPDOWN
    // ================================

    const profileBtn = document.getElementById("profileBtn");
    const profileMenu = document.getElementById("profileMenu");

    if (profileBtn && profileMenu) {

        profileBtn.addEventListener("click", function (event) {
            event.stopPropagation();

            profileMenu.classList.toggle("active");
        });

        document.addEventListener("click", function (event) {

            if (
                !profileMenu.contains(event.target) &&
                !profileBtn.contains(event.target)
            ) {
                profileMenu.classList.remove("active");
            }

        });
    }


    // ================================
    // NOTIFICATION DROPDOWN
    // ================================

    const notificationBtn =
        document.getElementById("notificationBtn");

    const notificationPanel =
        document.getElementById("notificationPanel");

    if (notificationBtn && notificationPanel) {

        notificationBtn.addEventListener("click", function (event) {

            event.stopPropagation();

            notificationPanel.classList.toggle("active");

        });

        document.addEventListener("click", function (event) {

            if (
                !notificationPanel.contains(event.target) &&
                !notificationBtn.contains(event.target)
            ) {
                notificationPanel.classList.remove("active");
            }

        });
    }

});