//selectors
let form = document.querySelector("form");//form element
let username = document.querySelector("#name");//name input
let role = document.querySelector("#role");//role input for user to fill
let bio = document.querySelector("#bio");//bio input for user to fill
let img = document.querySelector("#photo");//photo input for user to fill

//container for user cards
let cardContainer = document.querySelector(".card-containers");//container for user cards

//form on load show data from local storage

//user manager object
const usermanager = {
    users: [],//array to hold user objects
    init: function () {//initializes the user manager
        form.addEventListener("submit", this.submitForm.bind(this));
    },
    submitForm: function (e) {//handles form submission
        e.preventDefault();
        this.addUser();
        form.reset();
        this.renderUI();
        this.saveData();
    },
    addUser: function () {//adds a new user to the users array
        this.users.push({
            img: img.value,
            name: username.value,
            role: role.value,
            bio: bio.value
        });
    },
    renderUI: function () {//renders the user interface
        cardContainer.innerHTML = "";
        this.users.forEach((users, index) => {
            // Create main card
            const card = document.createElement('div');
            card.className = `card c${index}`;
            
            // Image
            const img = document.createElement('img');
            img.src = `${users.img}`;
            img.alt = "img";
            card.appendChild(img);

            // Username
            const h1 = document.createElement('h1');
            h1.className = 'username';
            h1.textContent = `${users.name}`;
            card.appendChild(h1);
            
            // Role
            const role = document.createElement('p');
            role.className = 'role';
            role.textContent = `${users.role}`;
            card.appendChild(role);
            
            // Bio
            const bio = document.createElement('p');
            bio.className = 'bio';
            bio.textContent =
            `${users.bio}`;
            card.appendChild(bio);
            
            //remove button
            const removeBtn = document.createElement('button');
            removeBtn.textContent = "Remove";
            removeBtn.classList.add("remove");
            card.appendChild(removeBtn);
            
            //remove button function
            removeBtn.addEventListener("click", function (e) {
                usermanager.removeUser(index);
                // console.log(index);
            });
            // Add to body (or any container)
            cardContainer.appendChild(card);

        });
    },
    removeUser: function (index) {
        this.users.splice(index, 1);
        this.renderUI();
        this.saveData();
    },//removes a user from the users array
    //local storage functions
    
    saveData: function () {//save data to local storage
        localStorage.setItem("DataProject", JSON.stringify(usermanager));
    },
    showData : function() {//show data from local storage
        const data = JSON.parse(localStorage.getItem("DataProject"));
        if (data) {
            usermanager.users = data.users;
            usermanager.renderUI();
        }
    }
}

usermanager.init();//initialize user manager
window.onload = usermanager.showData;