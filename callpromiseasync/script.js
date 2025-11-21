function profilelekarao(username,cb) {
    console.log('profile feching....');
    setTimeout(() => {
        cb({_id:12345678,username,age:20,email:"zain@gmail.com"});
    }, 2000);
}

function profilekisaariposts(id,cb) {
    console.log('profile feching...');
    setTimeout(() => {
        cb({_id : id,posts:['hey','hello','kya hall he']});
    }, 2000);
}

function profilekisaarishareposts(id,cb) {
    setTimeout(() => {
        cb({_id:id,shareData:[1,2,3,4,5,6,7,8,9,10]});
    }, 2000);
}

profilelekarao({name:'zain'},function(data){
    console.log(data);
    profilekisaariposts(data._id,function(posts){
        console.log(posts);
        profilekisaarishareposts(data._id,function(share){
            console.log(share);
        });
    });
});

let pr1 = new Promise((resolve, reject) => {
    setTimeout(() => {
        let rn = Math.floor(Math.random() * 10);
        if(rn>5){
            resolve(`resolve with ${rn}`);
        }else{
            reject(`reject with ${rn}`);
        }
    }, 1000);
});


// pr1.then(function(res){
//     console.log(res);
// }).catch(function(res){
//     console.log(res);
// });

(async function() {
    try{
        
        let val = await pr1;
        console.log(val);
        
    }catch(err){
        console.log(err,"nahi chclaaaaa...");
    }
})();

// abcd();