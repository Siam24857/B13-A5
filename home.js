const contaner = async() => {
    const res = await fetch("https://phi-lab-server.vercel.app/api/v1/lab/issues")
    const data = await res.json()
     allcon(data.data)
}

const allcon = (ones) => {
    const allcontainer = document.getElementById('container')

    ones.forEach(element => {

        const allcono = document.createElement("div")

        allcono.innerHTML = `
        <div class="card p-[16px] shadow-lg rounded-[10px] border-t-6 border-[#00A96E]"> 
            <div class="flex justify-between mb-[16px]">
                <img src="assets/Open-Status.png" alt="">
                <div class="bg-[#FEECEC] rounded-[10px] p-[3px] text-[#EF4444]">
                    ${element.priority}
                </div>
            </div>

            <div>
                <h2 class="font-semibold text-[14px] line-clamp-2">${element.title}</h2>
                <p class="line-clamp-2 text-[#64748B]">${element.description}</p>

                <div class="flex gap-2 pt-[16px] mb-3">

                    <div id="hgih" class="flex gap-2 h-[24px] items-center text-[#EF4444] bg-[#FECACA] rounded-full px-3 w-fit line-clamp-1 ">
                        <i class="fa-solid fa-bug"></i>
                        <span>${element.labels[0]}</span>
                    </div>

                    <div class="text-[#D97706] bg-[#FDE68A] rounded-full flex items-center gap-2 px-3 py-1 whitespace-nowrap w-fit">
                        <i class="fa-regular fa-life-ring"></i>
                        <span>${element.labels[1] ? element.labels[1] : 'that is wrong'}</span>
                    </div>

                </div>
            </div>

            <div class="w-full h-[1px] bg-[#E4E4E7]"></div>

            <div class="p-[16px]">
                <p class="mb-4 text-[#64748B]">#1 by ${element.author}</p>
                <p class="text-[#64748B]">${element.createdAt}</p>
            </div>
        </div>
        `

        const card = allcono.querySelector(".card")
        const high = document.getElementById("hgih")

        if (element.status !== "open") {
            card.classList.remove('border-[#00A96E]')
            card.classList.add('border-[#A855F7]')
        }
        if(element.labels[0] === "Enhancement"){
            high.classList.remove('text-[#EF4444] bg-[#FECACA]')
        }

        allcontainer.append(allcono)

    });
}


contaner()