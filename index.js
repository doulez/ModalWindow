let fruits = [
    {id:1, title:'Яблоко', price:20, img:"https://avatars.mds.yandex.net/i?id=8b426d97269716425590ef59f862128e0f8141c0-16349435-images-thumbs&n=13"},
    {id:2, title:'Апельсин', price:30, img:"https://avatars.mds.yandex.net/i?id=f8a45558a51cd054a8136dfd8c56bae0f05f3ef8-5244992-images-thumbs&n=13"},
    {id:3, title:'Манго', price:40, img:"https://avatars.mds.yandex.net/i?id=b974ce99f83a485be8c3b8f7f289072f48df50b8-4809878-images-thumbs&n=13"}
]

const toHTML = fruit => `
        <div class="col">
                <div class="card">
                    <img src="${fruit.img}" style="height: 300px;" class="card-img-top" alt="${fruit.title}" />
                    <div class="card-body">
                        <h5 class="card-title">${fruit.title}</h5>
                        <a href="#" class="btn btn-primary" data-btn="price" data-id="${fruit.id}">Посмотреть цену</a>
                        <a href="#" class="btn btn-danger" data-btn="remove" data-id="${fruit.id}">Удалить</a>
                    </div>
                </div>
            </div>
    `

function render(){
    const html = fruits.map(toHTML).join('')
    document.querySelector('#fruits').innerHTML = html
}

render()

const priceModal = $.modal({
    title:'Цена на товар',
    closable: true,//крестик есть(true), крестика нет(false)
    width:"400px",
    footerButtons:[
        {text:'Закрыть',type:'primary', handler(){
            priceModal.close();
        }}
    ]
})

document.addEventListener('click', e =>{
    e.preventDefault()
    const btnType = e.target.dataset.btn
    const id = +e.target.dataset.id
    const fruit = fruits.find(f => f.id === id);


    if(btnType === 'price'){
        priceModal.setContent(`
            <p>Цена на ${fruit.title}: <strong>${fruit.price}$</strong></p>
        `)
        priceModal.open();
    }else if(btnType === 'remove'){
        $.confirm({
            title:'Вы уверены?',
            content:`<p>Вы удаляете фрукт <strong>${fruit.title}</strong></p>`,
    }).then(()=>{
        fruits = fruits.filter(f => f.id !== id)
        render()
    }).catch(()=>{
        console.log('Cancel')
    })
    }
})

