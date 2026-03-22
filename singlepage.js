document.addEventListener("DOMContentLoaded", ()=>{
            let urlString = window.location.search
            let urlParams = new URLSearchParams(urlString)
            let id = urlParams.get("id")
            let allStudents = Cocktails.find(i => i.id == id)


            console.log(allStudents);
            
            document.querySelector("img").src = allStudents.Rasm,
            document.querySelector(".ism").innerHTML = allStudents.FIO,
            document.querySelector(".kurs").innerHTML = allStudents.Kurs

        })