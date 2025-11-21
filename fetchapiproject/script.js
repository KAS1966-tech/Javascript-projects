(function () {

    fetch("https://randomuser.me/api/?results=5000").then((rawdata) => {
        return rawdata.json()
    }).then((data) => {
        console.log(data);
        data.results.forEach((user) => {
            console.log(user);
            // Main card
            let card = document.createElement("div");
            card.className = "max-w-sm w-full bg-white dark:bg-gray-800 dark:text-gray-200 rounded-xl shadow-lg p-6 transition";

            // Profile image wrapper
            let imgWrapper = document.createElement("div");
            imgWrapper.className = "flex justify-center mb-4";
            card.appendChild(imgWrapper);

            // Image
            let img = document.createElement("img");
            img.src = `${user.picture.large}`;
            img.className = "w-28 h-28 rounded-full border object-cover";
            img.alt = "Profile";
            imgWrapper.appendChild(img);

            // Name
            let name = document.createElement("h2");
            name.className = "text-2xl font-semibold text-center";
            name.textContent = user.name.title + " " + user.name.first + " " + user.name.last;
            card.appendChild(name);

            // Gender + Age
            let genderAge = document.createElement("p");
            genderAge.className = "text-center text-gray-600 dark:text-gray-400 mb-4";
            genderAge.textContent = `${((Array(user.gender)).toString()).toUpperCase() + " • " + user.dob.age}`;
            card.appendChild(genderAge);

            // Info container
            let info = document.createElement("div");
            info.className = "space-y-2 text-sm";
            card.appendChild(info);

            // ID
            let id = document.createElement("p");
            id.innerHTML = `<span class="font-semibold">ID:</span> ${user.id.value}`;
            info.appendChild(id);

            // Username
            let username = document.createElement("p");
            username.innerHTML = `<span class="font-semibold">Username:</span> ${user.login.username}`;
            info.appendChild(username);

            // Email
            let email = document.createElement("p");
            email.innerHTML = `<span class="font-semibold">Email:</span> ${user.email}`;
            info.appendChild(email);

            // Cell
            let cell = document.createElement("p");
            cell.innerHTML = `<span class="font-semibold">Cell:</span> ${user.cell}`;
            info.appendChild(cell);

            // DOB
            let dob = document.createElement("p");
            dob.innerHTML = `<span class="font-semibold">DOB:</span> ${user.dob.date.split("T")[0]}`;
            info.appendChild(dob);

            // Location wrapper
            let locationWrapper = document.createElement("div");
            locationWrapper.className = "mt-3";
            info.appendChild(locationWrapper);

            // Location title
            let locTitle = document.createElement("p");
            locTitle.className = "font-semibold mb-1";
            locTitle.textContent = "Location:";
            locationWrapper.appendChild(locTitle);

            // Location body
            let locBody = document.createElement("div");
            locBody.className = "ml-3 space-y-1 text-gray-700 dark:text-gray-300";
            locationWrapper.appendChild(locBody);

            // Street
            let street = document.createElement("p");
            street.innerHTML = `<span class="font-semibold">Street:</span> ${user.location.street.name + " " + user.location.street.number}`;
            locBody.appendChild(street);

            // City
            let city = document.createElement("p");
            city.innerHTML = `<span class="font-semibold">City:</span> ${user.location.city}`;
            locBody.appendChild(city);

            // State
            let state = document.createElement("p");
            state.innerHTML = `<span class="font-semibold">State:</span> ${user.location.state}`;
            locBody.appendChild(state);

            // Country
            let country = document.createElement("p");
            country.innerHTML = `<span class="font-semibold">Country:</span> ${user.location.country}`;
            locBody.appendChild(country);

            // Postcode
            let postcode = document.createElement("p");
            postcode.innerHTML = `<span class="font-semibold">Postcode:</span> ${user.location.postcode}`;
            locBody.appendChild(postcode);

            // Append card to body
            document.querySelector(".cardContainer").appendChild(card);

        });

    });


}

)();