const rowBody = document.getElementById('rowBody');
const btns = document.querySelectorAll(".nav-link");
const loading = document.getElementById('loading');
const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');
const categoryLinks = document.querySelectorAll(".category-link");

async function getMeals(mealName='pizza') {
    loading.classList.remove('d-none');
    let data = await fetch(`https://forkify-api.herokuapp.com/api/search?q=${mealName}`);
    let meals = await data.json();   
    let mealsArray = meals.recipes || [];
    display(mealsArray);
    loading.classList.add('d-none');
}

function display(arr) {
    let box = '';
    if (arr.length === 0) {
        box = `<div class="col-12 text-center"><h4>No meals found </h4></div>`;
    } else {
        for (let i = 0; i < arr.length; i++){
            box += `
              <div class="col-md-4 col-lg-3">
                <div class="card h-100">
                  <img src="${arr[i].image_url}" class="card-img-top" alt="${arr[i].title}" />
                  <div class="card-body">
                    <p>${arr[i].title}</p>
                    <a href="${arr[i].source_url}" target="_blank" class="btn btn-warning btn-sm">View Recipe</a>
                  </div>
                </div>
              </div>`;
        }
    }
    rowBody.innerHTML = box;
}


getMeals();


btns.forEach(btn => {
    btn.addEventListener('click', function(e){
        let mealName = e.target.innerHTML.trim();
        if (mealName !== "Categories") { 
            getMeals(mealName);
        }
    });
});


searchForm.addEventListener('submit', function(e){
    e.preventDefault();
    let mealName = searchInput.value.trim();
    if(mealName) getMeals(mealName);
});



categoryLinks.forEach(link => {
    link.addEventListener('click', function(e){
        e.preventDefault();
        let category = e.target.innerHTML.trim();
        getMeals(category);
    });
});
