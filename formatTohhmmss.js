function formatDateTime(inputDateTime) {
    if (inputDateTime == '' || inputDateTime == "") {
        return '';
    }
    else {
        const inputDate = new Date(inputDateTime);

        const year = inputDate.getFullYear();
        const month = String(inputDate.getMonth() + 1).padStart(2, '0');
        const day = String(inputDate.getDate()).padStart(2, '0');
        const hours = String(inputDate.getHours()).padStart(2, '0');
        const minutes = String(inputDate.getMinutes()).padStart(2, '0');
        const seconds = String(inputDate.getSeconds()).padStart(2, '0');

        const formattedDateTime = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;

        return formattedDateTime;
    }
}

let inputDateTime = "2023-08-31T14:09:19+0000";
let formattedDateTime = formatDateTime(inputDateTime);

console.log(formattedDateTime); // Output: "2023-08-31 14:09:19"

inputDateTime = '';
formattedDateTime = formatDateTime(inputDateTime);

console.log(formattedDateTime);