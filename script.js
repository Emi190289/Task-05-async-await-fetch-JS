async function fetching(){
    try{
        const response = await fetch("https://jobicy.com/api/v2/remote-jobs");
        console.log(response);
        const data = await response.json() //converting  the response to the json format
        console.log(data.jobs[1])
    }
    catch(err){
        console.log(err)
    }
}
fetching()