// //if condition
//       let  age = 20;

//       if(age>=18){
//         console.log("You can vote");
//       }

//       //if...else consition
//       let age = 12;
//       if(age>=18){
//         console.log("You can vote");
//       }
//       else{
//         console.log("You cannot vote");
//       }

//       //Here the first condition is not satisfied so in this case the else runs 


//       //if...else if...else condition
//       let marks = 39;

//       if (marks>=80){    //80 and above value 80-100
//         console.log("Grade A");
//       }

//       else if(marks>=60){ //60 and above 60-79
//         console.log("Grade B");
//       }

//       else if(marks>=40){ //40 and above 40-59
//         console.log("Grade C");
//       }

//       else{ //39 and below 39-0
//         console.log("Fail");
//       }
//       //Logical AND and Logical OR
//     //Logical AND(&&)


//     let age = 20;
//     let isNepaliCitizen = true;
//     let liveInNepal = true;

//     if(age>=18 && isNepaliCitizen && liveInNepal){
//       console.log("You can vote");
//     }

//     else{
//       console.log("You cannot vote");
//     }


//     //Logical OR(||)
//     let age2 = 15;
//     let isNepaliCitizen2 = false;
//     let liveInNepal2 = false;

//     if(age2>=18 || isNepaliCitizen2 || liveInNepal2){
//       console.log("You can vote");
//     }

//     else{
//       console.log("You cannot vote");
//     }


//     //NOT(!)

//     let isLoggedIn = false; //not logged in

//     if(!isLoggedIn){
//       console.log("Please log in first");
//     }
//     else{
//       console.log("You can login");
//     }


    let username = "admin";
    let password = "password";

    //if the username and password match only then allow for the login or else print login failed
    if( username == "admin" && password == "password") {
      console.log("Logged in");
    }
    else {
      console.log("Login failed.");
    }