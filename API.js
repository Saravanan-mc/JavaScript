const API_URL = "https://jsonplaceholder.typicode.com/posts";

async function apiExample() {

    try{

        const getRes = await fetch(API_URL);
        const getData = await getRes.json();
        console.log("GET:", getData.slice(0,2));


        const postRes = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: "New Post",
                body: "This is a post",
                userId: 1
            })
        });

        const postData = await postRes.json();
        console.log("POST:", postData);


        const putRes = await fetch(`${API_URL}/1`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                id: 1,
                title: "Updated Post",
                body: "Updated body",
                userId: 1
            })
        });

        const putData = await putRes.json();
        console.log("PUT:", putData);


        const patchRes = await fetch(`${API_URL}/1`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: "Patched Title"
            })
        });

        const patchData = await patchRes.json();
        console.log("PATCH:", patchData);


        const deleteRes = await fetch(`${API_URL}/1`, {
            method: "DELETE"
        });
        console.log("DELETE:", deleteRes.status);


    }catch(error){
        console.log("Error:", error);
    }

}

apiExample();