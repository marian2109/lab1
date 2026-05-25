
const browserData = {

    platform: navigator.platform,

    userAgent: navigator.userAgent,

    language: navigator.language
};

localStorage.setItem(
    "browserInfo",
    JSON.stringify(browserData)
);

const savedData = JSON.parse(
    localStorage.getItem("browserInfo")
);

const browserInfoBlock =
    document.getElementById("browserInfo");

browserInfoBlock.innerHTML = `

    <div class="browser-card">

        <p>
            <strong>Операційна система:</strong>
            ${savedData.platform}
        </p>

        <p>
            <strong>Браузер:</strong>
            ${savedData.userAgent}
        </p>

        <p>
            <strong>Мова браузера:</strong>
            ${savedData.language}
        </p>

    </div>
`;



fetch("https://jsonplaceholder.typicode.com/posts/1/comments")

    .then(response => response.json())

    .then(data => {

        const commentsContainer =
            document.getElementById("comments");

        data.forEach(comment => {

            const commentElement =
                document.createElement("div");

            commentElement.classList.add("comment");

            commentElement.innerHTML = `

                <h4>
                    ${comment.name}
                </h4>

                <p>
                    ${comment.body}
                </p>
            `;

            commentsContainer.appendChild(
                commentElement
            );
        });
    });




setTimeout(() => {

    document.getElementById("modal")
        .style.display = "flex";

}, 60000);


const closeModalButton =
    document.getElementById("closeModal");

closeModalButton.addEventListener("click", () => {

    document.getElementById("modal")
        .style.display = "none";

});




const themeButton =
    document.getElementById("themeToggle");

themeButton.addEventListener("click", () => {

    document.body.classList.toggle(
        "dark-theme"
    );

});




const currentHour =
    new Date().getHours();

if (currentHour >= 7 && currentHour < 21) {
    

    document.body.classList.remove(
        "dark-theme"
    );

} else {

    document.body.classList.add(
        "dark-theme"
    );
}