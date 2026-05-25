const form = document.getElementById("commentForm");

form.onsubmit = (event) => {

    event.preventDefault();

    const author = form.elements["authorName"].value;
    const comment = form.elements["commentTextName"].value;
    const rating = form.elements["ratingName"].value;
    const isPublic = form.elements["publicName"].checked;


    if (author.length < 2) {
        alert("Ім’я повинно містити мінімум 2 символи");
        return;
    }

    if (comment.length < 5) {
        alert("Коментар занадто короткий");
        return;
    }

    if (rating < 1 || rating > 5) {
        alert("Рейтинг повинен бути від 1 до 5");
        return;
    }

    if (!isPublic) {
        alert("Потрібно дозволити публікацію");
        return;
    }


    const commentObject = {

        author: author,
        comment: comment,
        rating: rating,
        isPublic: isPublic,

        createdAt: Date.now()
    };

    console.log(commentObject);

    alert("Коментар успішно створений!");
};