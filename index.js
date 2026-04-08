const createlogin = (maxAttempts) => {
    let attempts = 0;
    return (input) =>{
    const secret = "password5155";
    if(attempts >maxAttempts){
        return "LOCKED: Too many attempts.";
    }
    if (input===secret){
        attempts = 0;
        return "Login successful!";
    }else{
        attempts++;
    return `wrong!${maxAttempts-attempts}attempts left`;
    }
};
}
const myLogin=createlogin(3);
console.log(myLogin("wrong1"));
console.log(myLogin("wrong2"));
console.log(myLogin("wrong3"));
console.log(myLogin("password5155"));