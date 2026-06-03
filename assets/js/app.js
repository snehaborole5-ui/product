const cl = console.log;
const spinner = document.getElementById('spinner');
const productContainer = document.getElementById('productContainer');

function fetchProdId(){
    // spinner start
    spinner.classList.remove('d-none')
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let success = Math.random() > 0.5 ? true : false;
            if(success){
             let res =`Product Id fetched successfully!!!`
             resolve(res)
            }else{
                let err = `Failed to fetch the product ID!!!`
                reject(err)
            }
        }, 900)
    })
}

function fetchProdDetails(){
    // spinner start
    spinner.classList.remove('d-none')
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let success = Math.random() > 0.5 ? true : false;
            if(success){
             let res =`Product details fetched successfully!!!`
             resolve(res)
            }else{
                let err = `Failed to fetch the product details!!!`
                reject(err)
            }
        },700)
    })
}

function fetchProdReviews(){
    // spinner start
    spinner.classList.remove('d-none')
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let success = Math.random() > 0.5 ? true : false;
            if(success){
             let res =`Product reviews fetched successfully!!!`
             resolve(res)
            }else{
                let err = `Failed to fetch the product reviews!!!`
                reject(err)
            }
        }, 600);
    })
}

function snackBar(msg, icon){
    Swal.fire({
        title : msg,
        timer : 3000,
        icon : icon
    })
}


const templating = (obj) => {
    
    let starRating = "";
    if (typeof obj.reviews === "number") {
        for (let i = 0; i < obj.reviews; i++) {
            starRating += "⭐";
        }
    } else {
        starRating = obj.reviews; 
    }

    let cardHtml = `
        <div class="col-md-6 offset-md-3 mt-4">
            <div class="card shadow-sm">
                <div class="card-body">
                    <h4>Product Name : ${obj.name}</h4>
                    <p>Product Price : ${obj.price || 'N/A'}</p>
                    <p>Product Reviews : <span class="text-warning">${starRating}</span></p>
                </div>
            </div>
        </div>
    `;
    productContainer.innerHTML += cardHtml;
};

fetchProdId()
    .then((res) => {
        cl(res)
        snackBar(res, 'success');
        return fetchProdDetails()
    })
    .then((res) => {
        cl(res)
        snackBar(res, 'success');
        templating({
            name : "iPhone 15 Pro Max",
            price : "Rs. 1,29,900",
            reviews : "4.8 out of 5"
        })
        return fetchProdReviews()
    })
    .then((res) => {
        cl(res)
        snackBar(res, 'success');
        templating({
            name : "iPhone 15 Pro Max",
            price : "Rs. 1,29,900",
            reviews : "Excellent Camera & Performance !! 5 "
        })
    })
    .catch((err) => {
        // cl(err)
        snackBar(err, 'error');
        // Swal.fire({
        //     title : err,
        //     icon : "error",
        //     timer : 3000
        // })
    })

    .finally(() => {
        // cl(`Process Done!!!`)
        spinner.classList.add('d-none')
    })