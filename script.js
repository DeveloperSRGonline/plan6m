// Load curriculum data from external JSON file
let curriculumData = [];
let progress = {};
let expandedMonth = 1;

// Load saved progress from localStorage
function loadSavedProgress() {
    const saved = localStorage.getItem('nexstack_progress');
    return saved ? JSON.parse(saved) : {};
}

// Save progress to localStorage
function saveProgress() {
    localStorage.setItem('nexstack_progress', JSON.stringify(progress));
}

// Toggle task completion
function handleToggleTask(monthIdx, weekIdx, taskIdx) {
    const key = `${monthIdx}-${weekIdx}-${taskIdx}`;
    progress[key] = !progress[key];
    saveProgress();
    renderApp();
}

// Calculate overall progress percentage
function calculateProgress() {
    let totalTasks = 0;
    let completedTasks = 0;

    curriculumData.forEach((month, mIdx) => {
        month.weeks.forEach((week, wIdx) => {
            week.tasks.forEach((task, tIdx) => {
                totalTasks++;
                if (progress[`${mIdx}-${wIdx}-${tIdx}`]) {
                    completedTasks++;
                }
            });
        });
    });

    return totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);
}

// Toggle month expansion
function toggleMonth(monthNum) {
    expandedMonth = expandedMonth === monthNum ? null : monthNum;
    renderApp();
}

// Render the entire app
function renderApp() {
    const root = document.getElementById('root');
    const progressPercentage = calculateProgress();

    root.innerHTML = `
        <div class="min-h-screen p-4 md:p-8 max-w-6xl mx-auto">
            
            <header class="mb-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-700">
                <div>
                    <h1 class="text-3xl font-bold text-white mb-2">
                        <i class="fa-solid fa-code text-blue-500 mr-3"></i>
                        NexStackDev 6-Month Blueprint
                    </h1>
                    <p class="text-slate-400 font-medium">Quantity → Feedback → Consistency → Quality</p>
                </div>
                <div class="mt-6 md:mt-0 w-full md:w-64 bg-slate-900 p-4 rounded-xl border border-slate-700 text-center">
                    <p class="text-sm text-slate-400 mb-2">Overall Progress</p>
                    <div class="w-full bg-slate-700 rounded-full h-3 mb-2">
                        <div 
                            class="bg-blue-500 h-3 rounded-full transition-all duration-500 ease-in-out" 
                            style="width: ${progressPercentage}%"
                        ></div>
                    </div>
                    <p class="text-xl font-bold text-blue-400">${progressPercentage}%</p>
                </div>
            </header>

            <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                <div class="bg-slate-800 p-5 rounded-xl border border-slate-700 shadow-md flex flex-col items-center text-center">
                    <i class="fa-solid fa-sun text-yellow-500 text-3xl mb-3"></i>
                    <h3 class="font-bold text-white">Morning Purity</h3>
                    <p class="text-sm text-slate-400 mt-1">Exercise, Bath, Pooja, Help Mom</p>
                </div>
                <div class="bg-slate-800 p-5 rounded-xl border border-slate-700 shadow-md flex flex-col items-center text-center">
                    <i class="fa-solid fa-cow text-green-400 text-3xl mb-3"></i>
                    <h3 class="font-bold text-white">Duty First</h3>
                    <p class="text-sm text-slate-400 mt-1">Water to 7 cows before 10:00 AM</p>
                </div>
                <div class="bg-slate-800 p-5 rounded-xl border border-slate-700 shadow-md flex flex-col items-center text-center">
                    <i class="fa-solid fa-book-open-reader text-purple-400 text-3xl mb-3"></i>
                    <h3 class="font-bold text-white">Family</h3>
                    <p class="text-sm text-slate-400 mt-1">Teach both sisters in the evening</p>
                </div>
                <div class="bg-slate-800 p-5 rounded-xl border border-slate-700 shadow-md flex flex-col items-center text-center">
                    <i class="fa-solid fa-moon text-indigo-400 text-3xl mb-3"></i>
                    <h3 class="font-bold text-white">Strict Recovery</h3>
                    <p class="text-sm text-slate-400 mt-1">Sleep by 9:30-10:00 PM (Machhar Dani)</p>
                </div>
            </div>

            <div class="bg-blue-900/30 border border-blue-500/50 rounded-xl p-4 mb-8 flex items-start">
                <i class="fa-solid fa-circle-info text-blue-400 mt-1 mr-3 text-lg"></i>
                <div>
                    <h4 class="text-blue-100 font-semibold mb-1">Deep Work Rules</h4>
                    <p class="text-sm text-blue-200/80">
                        Afternoon is for strict coding only. Set a timer, complete the task early, and respect the deadline. No distractions, no bad habits. YouTube pipeline: Shoot & Edit today for tomorrow (1-day buffer). Bulk shoot on weekends.
                    </p>
                </div>
            </div>

            <div class="space-y-4">
                ${curriculumData.map((month, mIdx) => `
                    <div class="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden transition-all duration-300">
                        <button 
                            onclick="toggleMonth(${month.month})"
                            class="w-full px-6 py-5 flex justify-between items-center hover:bg-slate-700/50 transition-colors text-left"
                        >
                            <div class="flex items-center">
                                <div class="bg-slate-900 text-blue-400 w-10 h-10 rounded-full flex items-center justify-center font-bold mr-4 border border-slate-700">
                                    M${month.month}
                                </div>
                                <h2 class="text-xl font-bold text-white">${month.title}</h2>
                            </div>
                            <i class="fa-solid fa-chevron-down text-slate-400 transition-transform duration-300 ${expandedMonth === month.month ? 'rotate-180' : ''}"></i>
                        </button>

                        ${expandedMonth === month.month ? `
                            <div class="p-6 pt-0 border-t border-slate-700/50 bg-slate-800/50">
                                <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                                    ${month.weeks.map((week, wIdx) => {
                                        const weekTasksCompleted = week.tasks.filter((_, tIdx) => progress[`${mIdx}-${wIdx}-${tIdx}`]).length;
                                        const isWeekDone = weekTasksCompleted === week.tasks.length;

                                        return `
                                            <div class="bg-slate-900 p-5 rounded-lg border ${isWeekDone ? 'border-green-500/50' : 'border-slate-700'}">
                                                <div class="flex justify-between items-center mb-4">
                                                    <h3 class="font-semibold text-blue-300">${week.title}</h3>
                                                    <span class="text-xs bg-slate-800 px-2 py-1 rounded text-slate-400">
                                                        ${weekTasksCompleted}/${week.tasks.length}
                                                    </span>
                                                </div>
                                                <div class="space-y-3">
                                                    ${week.tasks.map((task, tIdx) => {
                                                        const isChecked = progress[`${mIdx}-${wIdx}-${tIdx}`] || false;
                                                        return `
                                                            <label class="flex items-start cursor-pointer group">
                                                                <div class="mt-0.5 mr-3 flex-shrink-0">
                                                                    <input 
                                                                        type="checkbox" 
                                                                        class="custom-checkbox"
                                                                        ${isChecked ? 'checked' : ''}
                                                                        onchange="handleToggleTask(${mIdx}, ${wIdx}, ${tIdx})"
                                                                    />
                                                                </div>
                                                                <span class="text-sm ${isChecked ? 'text-slate-500 line-through' : 'text-slate-300 group-hover:text-white transition-colors'}">
                                                                    ${task}
                                                                </span>
                                                            </label>
                                                        `;
                                                    }).join('')}
                                                </div>
                                            </div>
                                        `;
                                    }).join('')}
                                </div>
                            </div>
                        ` : ''}
                    </div>
                `).join('')}
            </div>

            <footer class="mt-12 text-center text-slate-500 text-sm pb-8">
                <p>Built for Shivam • Consistency is the ultimate weapon.</p>
                <p class="mt-1">"Khatu Shyam Baba ki kripa aur tumhari mehnat, dono milkar success banenge."</p>
            </footer>
        </div>
    `;
}

// Initialize app
fetch('curriculum-data.json')
    .then(response => response.json())
    .then(data => {
        curriculumData = data;
        progress = loadSavedProgress();
        renderApp();
    })
    .catch(error => {
        console.error('Error loading curriculum data:', error);
    });
