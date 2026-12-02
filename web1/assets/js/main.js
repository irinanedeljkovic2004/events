window.onload = function(){
    const page = window.location.pathname.split('/').pop();

    getNavigation();
    setNavStyle(page);
    getFooter();

    if(page === '' || page==='index.html'){
        getUpcoming();
        getPopular();
        getCategories();
        getEvents();
        printFormCategories();
        initForm();
        getValues();
        getStats();
    }

    window.addEventListener('scroll', function(){
        setNavStyle(page);
    });
    document.getElementById('hamburger').addEventListener('click', toggleNavigation);
    $("#showMoreEvents").click(showMoreEvents);
};

const categoryTitles = ["Music", "Outdoor & Adventure", "Food & Drinks"];

function getNavigation(){
    const navigation = ['Home', 'Popular', 'Categories','Explore Events','Suggest an Event','About', 'Author', 'Zip'];
    const links = ['index.html', 'index.html#popular', 'index.html#categories','index.html#events','index.html#suggest', 'index.html#about','author.html', 'project.zip'];

    let print = '';
    print+= `<a href="#" id="hamburger">
              <span class="material-symbols-outlined">menu</span>
             </a>`;
    print+='<ul id="navigation" class="ulTop">';
    for(let i=0;i<navigation.length;i++){
        print+=`<li>
                    <a href='${links[i]}'>${navigation[i]}</a>
                </li>`;
    }
    print+='</ul>';

    document.querySelector("header nav").innerHTML = print;
}

function setNavStyle(page){
    const header = document.querySelector('header');

    if(page === 'author.html' || window.scrollY > 50){
        header.classList.add('navFull');
    }
    else{
        header.classList.remove('navFull');
    }
}

function getUpcoming(){
    const eventTitles = ["The Weeknd","Imagine Dragons","Billie Eilish"];
    const eventLocations = ["Turin, Italy","Turin, Italy","Rome, Italy"];
    const eventStartDates = ["Jun 6", "Jun 12","Jul 17"];

    const eventEndDates = ["Jun 10", "Jun 14","Jul 18"];

    const eventImages = ["weekend.jpg", "imaginedragons.jpg", "billie.jpg"];

    printEvents(eventTitles,eventLocations,eventStartDates,eventEndDates,eventImages, 'upcoming');
}

function printEvents(titles,locations,startDates, endDates,images, div){
    let print='';

    for(let i=0;i<titles.length;i++){
        print+=`<div class="event-card `;

        if(div === 'eventsContent' && i>5){
            print+=`hidden`;
        }
        
        print+=`">
                    <div class="eventImage">
                        <img src="assets/images/${images[i]}" alt="${titles[i]}"/>`;
                        if(div === 'eventsContent'){
                            print+=`<a href="#" class="favoriteBtn add">
                                        <span class="material-symbols-outlined">heart_plus</span>
                                    </a>`;
                        }
                    print+=`</div>

                    <div class="event-info">
                        <h3>${titles[i]}</h3>

                        <div class="event-details">
                            <span>
                                <span class="material-symbols-outlined">location_on</span>
                                ${locations[i]}
                            </span>

                            <span>
                                ${startDates[i]} – ${endDates[i]}
                            </span>
                        </div>
                    </div>
                </div>`;
    }

    document.getElementById(div).innerHTML = print;

    if(div === 'eventsContent'){
        const favoriteButtons = document.querySelectorAll(".favoriteBtn");
        for(let i=0;i<favoriteButtons.length;i++){
            favoriteButtons[i].addEventListener('click',toggleFavorite);
        }
    }
}

function getPopular(){
    const popularEventTitles = ["Tomorrowland", "Sziget Festival", "EXIT Festival"];
    const popularEventImages = ["tomorrowland.jpg", "sziget.jpg", "exit.jpg"];
    const popularEventLocations = ["Boom, Belgium", "Budapest, Hungary", "Novi Sad, Serbia"];
    const popularEventStartDates = ["17 Jul", "11 Aug", "9 Jul"];
    const popularEventEndDates = ["19 Jul", "15 Aug", "12 Jul"];
    const popularEventCategories = ["Electronic Music", "Music & Culture", "Music Festival"];
    const popularEventDescriptions = ["One of the world's biggest electronic music festivals, bringing together top DJs and music lovers from around the world.", "A multi-day festival filled with live music, art, cultural experiences and unforgettable performances.", "An iconic music festival held at the Petrovaradin Fortress, featuring international artists and an incredible atmosphere."];
    const popularEventPrices = [150, 80, 60];

    printPopular(popularEventTitles,popularEventImages,popularEventLocations,popularEventStartDates,popularEventEndDates,popularEventCategories,popularEventDescriptions,popularEventPrices);
}

function printPopular(titles,images,locations,startDates,endDates,categories,descriptions,prices){
    let print='';

    for(let i=0;i<titles.length;i++){
        print+=`
            <div class="popularList">

                <article class="popularCard">
                    <img src="assets/images/${images[i]}" alt="${titles[i]}"/>

                    <div class="popularInfo">
                        <span class="popularCategory">${categories[i]}</span>
                        <h3>${titles[i]}</h3>

                        <div class="popularDetails">
                            <span>📍 ${locations[i]}</span>
                            <span>📅 ${startDates[i]} – ${endDates[i]}</span>
                        </div>

                        <p>${descriptions[i]}</p>
                        <span class="popularPrice">From €${prices[i]}</span>
                    </div>
                </article>

            </div>`;
    }

    document.getElementById("popular").innerHTML += print;
}

function getCategories(){
    const categoryImages = ["music.jpg", "outdoor.jpg", "food.jpg"];
    const categoryDescriptions = ["Discover concerts, live performances and music festivals.", "Explore hiking trips, outdoor activities and adventures.", "Enjoy food festivals, wine tastings and culinary experiences."];
    const categoryFullDescriptions = ["Explore the world of music through live concerts, intimate acoustic performances and large-scale festivals. Discover new artists, enjoy unforgettable live shows and find events that bring music lovers together from all over the world.", "Discover the beauty of the outdoors through hiking trips, mountain adventures, camping weekends and nature escapes. Whether you enjoy challenging trails or relaxing outdoor activities, find your next adventure and explore new destinations.", "Celebrate food and drinks through exciting food festivals, traditional local specialties, wine tastings and unique culinary experiences. Discover new flavors, meet local producers and enjoy events dedicated to the love of good food.", "Discover art and culture through exhibitions, museums, theatre performances and cultural festivals. Explore creative spaces, learn about different traditions and experience events that celebrate history, art and creativity."];
    printCategories(categoryTitles,categoryImages,categoryDescriptions,categoryFullDescriptions);
}

function printCategories(titles,images,descriptions,fullDescription){
    let print='';

    for(let i=0;i<titles.length;i++){
        print+=`<div class="categoryCard">
                    <img src="assets/images/${images[i]}" alt="${titles[i]}"/>
                    <div class="categoryOverlay">
                        <h3>${titles[i]}</h3>
                        <p>${descriptions[i]}</p>
                        <p class="categoryFullDescription">${fullDescription[i]}</p>
                        <a href="#" class='showMoreBtn' data-id=${i}>Show more</a>
                    </div>
                </div>`;
    }

    document.getElementById("categories").innerHTML += print;

    document.querySelectorAll(".showMoreBtn").forEach(function(button){
        button.addEventListener('click',showMore);
    });
}

function showMore(e){
    e.preventDefault();

    const card = this.closest('.categoryCard');

    card.classList.toggle('expanded');
    if (card.classList.contains('expanded')) {
        this.textContent = 'Show less';
    } else {
        this.textContent = 'Show more';
    }
}

function getFooter(){
    const footer = document.querySelector('footer');

    const footerContent = document.createElement('div');
    footerContent.classList.add('footerContent');

    const title = document.createElement('h2');
    title.textContent = 'Event Planner';

    const slogan = document.createElement('p');
    slogan.textContent = 'Discover. Save. Attend.';

    const docLink = document.createElement('a');
    docLink.href = 'documentation.pdf';
    docLink.target = '_blank';
    docLink.textContent = 'Documentation';

    footerContent.appendChild(title);
    footerContent.appendChild(slogan);
    footerContent.appendChild(docLink);

    const footerBottom = document.createElement('div');
    footerBottom.classList.add('footerBottom');

    const copyright = document.createElement('p');
    copyright.textContent = '© ' + new Date().getFullYear() + ' Event Planner. All rights reserved.';

    footerBottom.appendChild(copyright);

    footer.appendChild(footerContent);
    footer.appendChild(footerBottom);
}

function getEvents(){
    const eventTitles = ["The Weeknd", "Imagine Dragons", "Billie Eilish", "Ghostly Kisses", "Coldplay", "Dua Lipa", "Arctic Monkeys", "Lana Del Rey", "Tomorrowland", "Sziget Festival", "EXIT Festival", "Ultra Europe"];

    const eventImages = ["weekend.jpg", "imaginedragons.jpg", "billie.jpg", "ghostlykisses.jpg", "coldplay.jpg", "dualipa.jpg", "arcticmonkeys.jpg", "lanadelrey.jpg", "tomorrowland.jpg", "sziget.jpg", "exit.jpg", "ultraeurope.jpg"];

    const eventLocations = ["Turin, Italy", "Milan, Italy", "Milan, Italy", "Turin, Italy", "Rome, Italy", "Florence, Italy", "Bologna, Italy", "Venice, Italy", "Boom, Belgium", "Budapest, Hungary", "Novi Sad, Serbia", "Split, Croatia"];

    const eventStartDates = ["Jun 6", "Jun 12", "Jun 18", "Jun 22", "Jul 2", "Jul 10", "Jul 17", "Jul 24", "Jul 17", "Aug 11", "Jul 9", "Jul 10"];

    const eventEndDates = ["Jun 6", "Jun 12", "Jun 18", "Jun 22", "Jul 2", "Jul 10", "Jul 17", "Jul 24", "Jul 19", "Aug 15", "Jul 12", "Jul 12"];

    printEvents(eventTitles,eventLocations,eventStartDates,eventEndDates,eventImages, 'eventsContent');
}

function toggleFavorite(e){
    e.preventDefault();
    const fav = this;
    const icon = fav.querySelector('span');

    if (fav.classList.contains('add')) {
        icon.textContent = 'heart_minus';
    } else {
        icon.textContent = 'heart_plus';
    }

    fav.classList.toggle('add');
    fav.classList.toggle('remove');
}

function printFormCategories(){
    let print='';
    print+=`<option value="0">Select category</option>`;

    for(let i=0;i<categoryTitles.length;i++){
        print+=`<option value="${i+1}">${categoryTitles[i]}</option>`;
    }
    document.getElementById("category").innerHTML = print;
}

let eventNameRegex=/^[A-ZČĆŠĐŽ][\wčćšđžČĆŠĐŽ&'\- ]{2,49}$/;
let locationRegex=/^[A-ZČĆŠĐŽ][a-zčćšđž]+( [A-ZČĆŠĐŽ]?[a-zčćšđž]+)*, ?[A-ZČĆŠĐŽ][a-zčćšđž]+( [A-ZČĆŠĐŽ]?[a-zčćšđž]+)*$/;
let priceRegex=/^[1-9]\d{0,3}(\.\d{1,2})?$/;
let emailRegex=/^\w+([\.-]\w+)*@\w+([\.-]\w+)*\.[a-z]{2,4}$/;

function initForm(){
    document.getElementById("eventName").addEventListener('keyup',function(){
        validateInput('#eventName', eventNameRegex);
    });
    document.getElementById("location").addEventListener('keyup',function(){
        validateInput('#location', locationRegex);
    });
    document.getElementById("price").addEventListener('keyup',function(){
        validateInput('#price', priceRegex);
    });
    document.getElementById("email").addEventListener('keyup',function(){
        validateInput('#email', emailRegex);
    });
    document.getElementById('startDate').addEventListener('change', validateDates);
    document.getElementById('endDate').addEventListener('change', validateDates);
    document.getElementById("category").addEventListener('change',validateCategory);
    document.getElementById("description").addEventListener('keyup',validateDescription);
    document.getElementById("terms").addEventListener('change',validateTerms);
    document.getElementById("submitEvent").addEventListener('click',submitForm);
}


function validateInput(inputId,regex){
    if(regex.test(document.querySelector(inputId).value.trim())){
        $(inputId).closest('.formGroup').find('.errorMsg').hide();
        return 0;
    }
    else{
        $(inputId).closest('.formGroup').find('.errorMsg').show();
        return 1;
    }
}

function getToday(){
    const d = new Date();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${month}-${day}`;
}

function validateDates(){
    const start = document.getElementById('startDate').value;
    const end = document.getElementById('endDate').value;

    let err=0;
    if(start !== '' && start >= getToday()){
        $("#startDate").closest('.formGroup').find('.errorMsg').hide();
    }
    else{
        $("#startDate").closest('.formGroup').find('.errorMsg').show();
        err++;
    }

    if(end !== '' && start !== '' && end >= start){
        $("#endDate").closest('.formGroup').find('.errorMsg').hide();
    }
    else{
        $("#endDate").closest('.formGroup').find('.errorMsg').show();
        err++;
    }
    return err;
}

function validateCategory(){
    if(document.getElementById("category").selectedIndex != 0){
        $('#category').closest('.formGroup').find('.errorMsg').hide();
        return 0;
    }
    else{
        $('#category').closest('.formGroup').find('.errorMsg').show();
        return 1;
    }
}

function validateTerms(){
    if(document.getElementById("terms").checked){
        $('#terms').closest('.formGroup').find('.errorMsg').hide();
        return 0;
    }
    else{
        $('#terms').closest('.formGroup').find('.errorMsg').show();
        return 1;
    }
}

function validateDescription(){
    const words = document.getElementById('description').value.trim().split(/\s+/);

    if(words.length >= 20){
        $('#description').closest('.formGroup').find('.errorMsg').hide();
        return 0;
    }
    else{
        $('#description').closest('.formGroup').find('.errorMsg').show();
        return 1;
    }
}

function submitForm(){
    let errors = 0;

    errors += validateInput('#eventName', eventNameRegex);
    errors += validateCategory();
    errors += validateInput('#location', locationRegex);
    errors += validateDates();
    errors += validateInput('#price', priceRegex);
    errors += validateDescription();
    errors += validateInput('#email', emailRegex);
    errors += validateTerms();

    const formMsg = document.getElementById('formMsg');

    if(errors===0){
        formMsg.textContent = 'Your event has been submitted successfully!';
        formMsg.classList.remove('error');
        formMsg.classList.add('success');
        $('#formMsg').show();

        $('#submitEvent').closest('form').find('.errorMsg').hide();

        document.getElementById('eventName').value = '';
        document.getElementById('category').selectedIndex = 0;
        document.getElementById('location').value = '';
        document.getElementById('startDate').value = '';
        document.getElementById('endDate').value = '';
        document.getElementById('price').value = '';
        document.getElementById('description').value = '';
        document.getElementById('email').value = '';
        document.getElementById('terms').checked = false;
    }
    else{
        formMsg.textContent = 'Please correct the errors in the form.';
        formMsg.classList.remove('success');
        formMsg.classList.add('error');
        $('#formMsg').show();
    }
}

function getValues(){
    const valueIcons = ["travel_explore", "favorite", "groups"];
    const valueTitles = ["Discover", "Save", "Share"];
    const valueDescriptions = ["Browse concerts, festivals and local events by category and location, all in one place.", "Keep track of the events you love and build your own list of experiences to attend.", "Know about an event others shouldn't miss? Suggest it and help the community grow."];

    printValues(valueIcons,valueTitles,valueDescriptions);
}

function printValues(icons,titles,descriptions){
    let print='';

    for(let i=0;i<titles.length;i++){
        print+=`<article class="valueCard">
                    <span class="material-symbols-outlined">${icons[i]}</span>
                    <h3>${titles[i]}</h3>
                    <p>${descriptions[i]}</p>
                </article>`;
    }

    document.getElementById("values").innerHTML = print;
}

function getStats(){
    const statNumbers = ["500+", "30", "10k", "4"];
    const statLabels = ["Events listed", "Countries", "Happy visitors", "Event categories"];

    printStats(statNumbers,statLabels);
}

function printStats(numbers,labels){
    const aboutStats = document.getElementById("aboutStats");

    for(let i=0;i<numbers.length;i++){
        const statItem = document.createElement('div');
        statItem.classList.add('statItem');

        const number = document.createElement('h3');
        number.textContent = numbers[i];

        const label = document.createElement('p');
        label.textContent = labels[i];

        statItem.appendChild(number);
        statItem.appendChild(label);

        aboutStats.appendChild(statItem);
    }
}

function toggleNavigation(e){
    e.preventDefault();

    document.getElementById('navigation').classList.toggle('open');
}

function showMoreEvents(e){
    e.preventDefault();

    $('.event-card').removeClass('hidden');
    $('#showMoreEvents').addClass('hidden');
}