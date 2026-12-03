var users = [
    {
        "img": "john.png",
        "name": "John Doe",
        "gender": "Male"
    },
    {
        "img": "jane.png",
        "name": "Jane Doe",
        "gender": "Female"
    }
]

var curId = 0;

function toggleUser() {
    curId = (curId + 1) % users.length;
    var userImg = document.getElementById("user-img");
    var userName = document.getElementById("user-name");
    var userGender = document.getElementById("user-gender");

    userImg.src = users[curId].img;
    userName.innerHTML = users[curId].name;
    userGender.innerHTML = users[curId].gender;
}

function randomUser() {
    fetch("https://randomuser.me/api/")
    .then(function(res) {
        return res.json();
    })
    .then(function(data) {
        var user = data.results[0];
        var userImg = document.getElementById("user-img");
        var userName = document.getElementById("user-name");
        var userGender = document.getElementById("user-gender");

        userImg.src = user.picture.large;
        userName.innerHTML = `${user.name.first} ${user.name.last}`;
        userGender.innerHTML = user.gender;
    })
    .catch(function(err) {
        console.error("Error fetching random user:", err);
    })
}