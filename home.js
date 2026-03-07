// Global variable to store fetched issues
let allData = [];

// Fetch Issues from API
const contaner = async () => {
    try {
        const res = await fetch("https://phi-lab-server.vercel.app/api/v1/lab/issues")
        const data = await res.json()
        allData = data.data
        renderCards(allData)
        updateNumber(allData.length)
    } catch (err) {
        console.error("Error fetching issues:", err)
    }
}

// Function to render cards
const renderCards = (ones) => {
    const allcontainer = document.getElementById('container')
    allcontainer.innerHTML = ""

    ones.forEach(element => {
        const allcono = document.createElement("div")

        allcono.innerHTML = `
        <div onclick="my_modal_1(${element.id}).showModal()" class="card p-4 shadow-lg rounded-lg border-t-4 border-[#00A96E]">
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

// Add Event Listeners for Buttons
document.getElementById('all').addEventListener('click', () => changeFilter('all'))
document.getElementById('open').addEventListener('click', () => changeFilter('open'))
document.getElementById('close').addEventListener('click', () => changeFilter('close'))

// Initial Fetch

const my_modal_1 = async (id) => {
    try {
        const response = await fetch(`https://phi-lab-server.vercel.app/api/v1/lab/issue/${id}`);
        const data = await response.json();
        modadettai(data.data);
        document.getElementById('my_modal_1').showModal();
    } catch (error) {
        console.error("Error fetching issue:", error);
    }
};

const modaboxs = document.getElementById('modalbox');

const modadettai = (details) => {
    modaboxs.innerHTML = `
        <h3 class="text-lg font-bold mb-4">Fix broken image uploads</h3>
        <div class="flex gap-3">
            <button class="btn btn-active btn-success rounded-2xl">Opened</button>
        </div>
        <p class="text-[#64748B] mt-1"> • Opened by Fahim Ahmed • 22/02/2026</p>
        <div class="flex gap-2 pt-4 mb-3">
            <div class="label1 flex gap-2 h-6 items-center text-[#EF4444] bg-[#FECACA] rounded-full px-3 w-fit">
                <i class="fa-solid fa-bug"></i>
                <span>lert</span>
            </div>
            <div class="text-[#D97706] bg-[#FDE68A] rounded-full flex items-center gap-2 px-3 py-1 whitespace-nowrap w-fit line-clamp-1">
                <i class="fa-regular fa-life-ring"></i>
                <span>okbir</span>
            </div>
        </div>
        <p class="text-[#64748B]">The navigation menu doesn't collapse properly on mobile devices. Need to fix the responsive behavior.</p>
        <div class="mt-4 flex justify-between">
            <div>
                <p class="text-[#64748B]">Assignee:</p>
                <p class="text-[16px] font-semibold">Fahim Ahmed</p>
            </div>
            <div>
                <p class="text-[#64748B]">Priority:</p>
                <div class="text-[#FEECEC] rounded-xl p-2 bg-[#EF4444]">High</div>
            </div>
        </div>
    `;
};

contaner()
