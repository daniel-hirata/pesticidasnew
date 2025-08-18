const elements = document.querySelectorAll('.hidden')

const myObserver = new IntersectionObserver( (entries )=> {
    entries.forEach( (entry) => {
        if(entry.isIntersecting){
            entry.target.classList.add('sh')
        } else{
            entry.target.classList.remove('sh')

        }
    })
})

elements.forEach((element)=> myObserver.observe(element))

