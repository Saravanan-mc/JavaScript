let promise =  new Promise(function(res, rej){
    let ok = true;

    if(ok){
        res("Task completed");
    }
    else{
        rej("Task failed");
    }
});

promise
    .then(function(ans){
        console.log(ans);
    })
    .catch(err=>console.log(err));