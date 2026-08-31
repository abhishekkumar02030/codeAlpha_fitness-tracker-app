// Get elements
const fitnessForm = document.getElementById("fitnessForm");

const totalSteps = document.getElementById("totalSteps");
const totalWorkout = document.getElementById("totalWorkout");
const totalCalories = document.getElementById("totalCalories");

const stepProgress = document.getElementById("stepProgress");
const workoutProgress = document.getElementById("workoutProgress");
const calorieProgress = document.getElementById("calorieProgress");

const stepPercent = document.getElementById("stepPercent");
const workoutPercent = document.getElementById("workoutPercent");
const caloriePercent = document.getElementById("caloriePercent");

const activityList = document.getElementById("activityList");
const clearData = document.getElementById("clearData");


// Get saved data from LocalStorage
let activities = JSON.parse(localStorage.getItem("fitnessActivities")) || [];


// Form submit
fitnessForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const exercise = document.getElementById("exercise").value;
    const steps = Number(document.getElementById("steps").value);
    const workout = Number(document.getElementById("workout").value);
    const calories = Number(document.getElementById("calories").value);

    const activity = {
        id: Date.now(),
        exercise: exercise,
        steps: steps,
        workout: workout,
        calories: calories
    };

    activities.push(activity);

    saveData();
    displayData();

    fitnessForm.reset();
});


// Save data
function saveData() {
    localStorage.setItem(
        "fitnessActivities",
        JSON.stringify(activities)
    );
}


// Display dashboard data
function displayData() {

    let steps = 0;
    let workout = 0;
    let calories = 0;

    activities.forEach(function(activity) {

        steps += activity.steps;
        workout += activity.workout;
        calories += activity.calories;

    });

    // Update dashboard
    totalSteps.textContent = steps;
    totalWorkout.textContent = workout;
    totalCalories.textContent = calories;


    // Daily goals
    const stepGoal = 10000;
    const workoutGoal = 60;
    const calorieGoal = 500;


    // Calculate percentages
    const stepsPercentage = Math.min(
        Math.round((steps / stepGoal) * 100),
        100
    );

    const workoutPercentage = Math.min(
        Math.round((workout / workoutGoal) * 100),
        100
    );

    const caloriePercentage = Math.min(
        Math.round((calories / calorieGoal) * 100),
        100
    );


    // Update progress bars
    stepProgress.style.width = stepsPercentage + "%";
    workoutProgress.style.width = workoutPercentage + "%";
    calorieProgress.style.width = caloriePercentage + "%";


    // Update percentage text
    stepPercent.textContent = stepsPercentage + "%";
    workoutPercent.textContent = workoutPercentage + "%";
    caloriePercent.textContent = caloriePercentage + "%";


    // Display activity history
    activityList.innerHTML = "";

    if (activities.length === 0) {

        activityList.innerHTML =
            "<p>No activities added yet.</p>";

        return;
    }


    activities.forEach(function(activity) {

        const div = document.createElement("div");

        div.className = "activity";

        div.innerHTML = `
            <div>
                <h3>${activity.exercise}</h3>
                <p>
                    Steps: ${activity.steps} |
                    Workout: ${activity.workout} min |
                    Calories: ${activity.calories} kcal
                </p>
            </div>

            <button
                class="delete-btn"
                onclick="deleteActivity(${activity.id})">
                Delete
            </button>
        `;

        activityList.appendChild(div);

    });
}


// Delete activity
function deleteActivity(id) {

    activities = activities.filter(function(activity) {
        return activity.id !== id;
    });

    saveData();
    displayData();
}


// Clear all data
clearData.addEventListener("click", function() {

    if (activities.length === 0) {
        return;
    }

    const confirmDelete = confirm(
        "Are you sure you want to delete all fitness data?"
    );

    if (confirmDelete) {

        activities = [];

        saveData();
        displayData();
    }
});


// Display saved data when page opens
displayData();