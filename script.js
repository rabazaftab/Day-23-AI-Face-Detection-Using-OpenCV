const uploadBox =
    document.getElementById("uploadBox");

const imageInput =
    document.getElementById("imageInput");

const imagePreview =
    document.getElementById("imagePreview");

const previewContainer =
    document.getElementById("previewContainer");

const detectBtn =
    document.getElementById("detectBtn");


let selectedFile = null;


uploadBox.addEventListener(
    "click",
    () => {
        imageInput.click();
    }
);


imageInput.addEventListener(
    "change",
    handleFile
);


uploadBox.addEventListener(
    "dragover",
    (event) => {

        event.preventDefault();

        uploadBox.style.borderColor =
            "#6366f1";

    }
);


uploadBox.addEventListener(
    "dragleave",
    () => {

        uploadBox.style.borderColor =
            "#a5b4fc";

    }
);


uploadBox.addEventListener(
    "drop",
    (event) => {

        event.preventDefault();

        uploadBox.style.borderColor =
            "#a5b4fc";

        const file =
            event.dataTransfer.files[0];

        if (file) {

            processFile(file);

        }

    }
);


function handleFile(event) {

    const file =
        event.target.files[0];

    if (file) {

        processFile(file);

    }

}


function processFile(file) {

    const allowedTypes = [
        "image/jpeg",
        "image/jpg",
        "image/png"
    ];


    if (
        !allowedTypes.includes(
            file.type
        )
    ) {

        showError(
            "Please upload a JPG, JPEG, or PNG image."
        );

        return;

    }


    selectedFile = file;


    const reader =
        new FileReader();


    reader.onload = function(event) {

        imagePreview.src =
            event.target.result;

        previewContainer.classList.remove(
            "hidden"
        );

        detectBtn.disabled = false;

    };


    reader.readAsDataURL(file);

}


detectBtn.addEventListener(
    "click",
    detectFaces
);


async function detectFaces() {

    if (!selectedFile) {

        showError(
            "Please select an image first."
        );

        return;

    }


    const loading =
        document.getElementById("loading");

    const resultSection =
        document.getElementById("resultSection");

    const error =
        document.getElementById("error");


    error.classList.add("hidden");

    resultSection.classList.add("hidden");

    loading.classList.remove("hidden");

    detectBtn.disabled = true;

    detectBtn.textContent =
        "Detecting...";


    const formData =
        new FormData();

    formData.append(
        "file",
        selectedFile
    );


    try {

        const response =
            await fetch(
                "/detect-face",
                {
                    method: "POST",
                    body: formData
                }
            );


        const data =
            await response.json();


        if (!response.ok) {

            throw new Error(
                data.detail ||
                "Face detection failed."
            );

        }


        document.getElementById(
            "faceCount"
        ).textContent =
            `${data.faces_detected} Face(s) Detected`;


        const resultImage =
            document.getElementById(
                "resultImage"
            );


        resultImage.src =
            `${data.image_url}?t=${Date.now()}`;


        resultSection.classList.remove(
            "hidden"
        );


        resultSection.scrollIntoView({
            behavior: "smooth"
        });


    } catch (error) {

        showError(
            error.message
        );

    } finally {

        loading.classList.add("hidden");

        detectBtn.disabled = false;

        detectBtn.textContent =
            "Detect Faces";

    }

}


function showError(message) {

    const error =
        document.getElementById("error");

    error.textContent = message;

    error.classList.remove("hidden");

}