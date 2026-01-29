document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('submitBtn').addEventListener('click', change);
});

function change() {
    let fullName = document.getElementById("name").value.trim();

    if (fullName === "") {
        alert("Iltimos F.I.O ni kiriting!");
        return;
    }

    let parts = fullName.split(" ").filter(part => part !== "");

    if (parts.length < 3) {
        alert("Iltimos F.I.O to'liq kiriting: Familiya Ism Otasining ismi");
        return;
    }

    let familiya = parts[0];
    let ism = parts[1];
    let otasi = parts.slice(2).join(" ");

    document.getElementById("a").innerHTML = "Ismingiz: " + ism;
    document.getElementById("b").innerHTML = "Familiyangiz: " + familiya;
    document.getElementById("c").innerHTML = "Otasining ismi: " + otasi;
}