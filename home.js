const loading = document.getElementById('loadind')

const loads = (value) => {
    if(value === true){
        loading.classList.remove('hidden')
    } else {
        loading.classList.add('hidden')
    }
}

// Test the loading function
loads(false)

let allData = [];

// Fetch Issues from API
const contaner = async () => {
    try {
        loads(true) // Show loading before fetch
        const res = await fetch("https://phi-lab-server.vercel.app/api/v1/lab/issues")
        const data = await res.json()
        allData = data.data
        renderCards(allData)
        updateNumber(allData.length)
        loads(false) // Hide loading after fetch
    } catch (err) {
        console.error("Error fetching issues:", err)
        loads(false) // Hide loading even if there's an error
    }
}

// Function to render cards
const renderCards = (ones) => {
    loads(true)
    const allcontainer = document.getElementById('container')
    allcontainer.innerHTML = " "

    ones.forEach(element => {
        const allcono = document.createElement("div")

        allcono.innerHTML = `
        <div onclick="openModal(${element.id})" class="card p-4 shadow-lg rounded-lg border-t-4 border-[#00A96E] cursor-pointer">
            <div class="flex justify-between mb-4">
                <img src="assets/Open-Status.png" alt="" class="h-6">
                <div class="bg-[#FEECEC] rounded-lg p-1 text-[#EF4444]">${element.priority}</div>
            </div>

            <div>
                <h2 class="font-semibold text-sm line-clamp-2">${element.title}</h2>
                <p class="line-clamp-2 text-[#64748B]">${element.description}</p>

                <div class="flex gap-2 pt-4 mb-3">
                    <div class="label1 flex gap-2 h-6 items-center text-[#EF4444] bg-[#FECACA] rounded-full px-3 w-fit">
                        <i class="fa-solid fa-bug"></i>
                        <span>${element.labels[0]}</span>
                    </div>

                    <div class="text-[#D97706] bg-[#FDE68A] rounded-full flex items-center gap-2 px-3 py-1 whitespace-nowrap w-fit line-clamp-1">
                        <i class="fa-regular fa-life-ring"></i>
                        <span>${element.labels[1] ? element.labels[1] : 'that is wrong'}</span>
                    </div>
                </div>
            </div>

            <div class="w-full h-px bg-[#E4E4E7]"></div>

            <div class="p-4">
                <p class="mb-2 text-[#64748B]">#1 by ${element.author}</p>
                <p class="text-[#64748B]">${new Date(element.createdAt).toLocaleString()}</p>
            </div>
        </div>
        `
        loads(false)

        const card = allcono.querySelector(".card")
        const high = allcono.querySelector(".label1")

        // Status Border
        if (element.status !== "open") {
            card.classList.remove('border-[#00A96E]')
            card.classList.add('border-[#A855F7]')
        }

        // Enhancement Label Color
        if (element.labels[0] === "enhancement") {
            high.classList.remove('text-[#EF4444]', 'bg-[#FECACA]')
            high.classList.add('text-[#00A96E]', 'bg-[#BBF7D0]')
        }

        allcontainer.append(allcono)
    })
}

// Update number of issues displayed
const updateNumber = (num) => {
    const number = document.getElementById("numbers")
    if(number) number.innerText = num
}

// Filter function for buttons
const changeFilter = (id) => {
    document.querySelectorAll('.btn').forEach(b => b.classList.remove('btn-primary'))
    document.getElementById(id).classList.add('btn-primary')

    if (id === 'all') {
        renderCards(allData)
        updateNumber(allData.length)
    }
    if (id === 'open') {
        const openData = allData.filter(el => el.status === "open")
        renderCards(openData)
        updateNumber(openData.length)
    }
    if (id === 'close') {
        const closeData = allData.filter(el => el.status !== "open")
        renderCards(closeData)
        updateNumber(closeData.length)
    }
}

// Fixed search function
const searcbox = async (searchText) => {
    try {
        loads(true) // Show loading before search
        const res = await fetch(`https://phi-lab-server.vercel.app/api/v1/lab/issues/search?q=${searchText}`)
        const data = await res.json()
        console.log(data.data)
        renderCards(data.data)
        updateNumber(data.data.length)
        loads(false) // Hide loading after search
    } catch (err) {
        console.error("Error fetching issues:", err)
        loads(false) // Hide loading even if there's an error
    }
}

// Fixed search event listener
document.getElementById('secrh-btn').addEventListener("click", () => {
    const searchValue = document.getElementById('secr-value').value
    searcbox(searchValue)
})

// Global function to open modal (called from onclick)
window.openModal = async (id) => {
    try {
        loads(true) // Show loading before fetching modal data
        const response = await fetch(`https://phi-lab-server.vercel.app/api/v1/lab/issue/${id}`);
        const data = await response.json();
        modadettai(data.data);
        loads(false) // Hide loading after data is loaded
        document.getElementById('my_modal_1').showModal();
    } catch (error) {
        console.error("Error fetching issue:", error);
        loads(false) // Hide loading even if there's an error
    }
};
 
    
const modaboxs = document.getElementById('modalbox');
 

const modadettai = (details) => {
    modaboxs.innerHTML = `
        <h3 class="text-lg font-bold mb-4">${details.title}</h3>
        <div class="flex flex-wrap gap-3 mb-1 items-center">
            <button class="btn btn-active ${details.status === 'open' ? 'btn-success' : 'btn-error'} rounded-2xl">${details.status === 'open' ? 'Opened' : 'Closed'}</button>
            <p class="text-[#64748B] mt-1"> • Opened by ${details.author} • ${new Date(details.createdAt).toLocaleDateString()}</p>
        </div>
        <div class="flex gap-2 pt-4 mb-3">
            <div class="label1 flex gap-2 h-6 items-center text-[#EF4444] bg-[#FECACA] rounded-full px-3 w-fit">
                <i class="fa-solid fa-bug"></i>
                <span>${details.labels[0]}</span>
            </div>
            <div class="text-[#D97706] bg-[#FDE68A] rounded-full flex items-center gap-2 px-3 py-1 whitespace-nowrap w-fit line-clamp-1">
                <i class="fa-regular fa-life-ring"></i>
                <span>${details.labels[1] ? details.labels[1] : 'that is wrong'}</span>
            </div>
        </div>
        <p class="text-[#64748B]">${details.description}</p>
        <div class="mt-4 flex justify-between">
            <div>
                <p class="text-[#64748B]">Assignee:</p>
                <p class="text-[16px] font-semibold">${details.assignee || 'Unassigned'}</p>
            </div>
            <div>
                <p class="text-[#64748B]">Priority:</p>
                <div class="text-white rounded-xl px-3 py-1 ${details.priority === 'High' ? 'bg-[#EF4444]' : details.priority === 'Medium' ? 'bg-[#F59E0B]' : 'bg-[#10B981]'}">${details.priority}</div>
            </div>
        </div>
        <div class="modal-action">
            <form method="dialog">
                <button class="btn">Close</button>
            </form>
        </div>
    `;
};

// Add Event Listeners for Buttons
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('all').addEventListener('click', () => changeFilter('all'))
    document.getElementById('open').addEventListener('click', () => changeFilter('open'))
    document.getElementById('close').addEventListener('click', () => changeFilter('close'))
    
    // Initial Fetch
    contaner()
});