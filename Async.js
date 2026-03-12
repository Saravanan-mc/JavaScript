const { response } = require("express")

const Users = async () => {
    const api = await fetch("https://jsonplaceholder.typicode.com/posts")
    const UserData = await response.json()
    console.log(UserData);
    return UserData;
}

Users();