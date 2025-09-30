const { errormessage, notFoundError } = require("@/library/function")
const { Brand, Review } = require("@/models")



class ReviewsController {
    index = async (req, res, next) => {
        try {
         let reviews = await Review.aggregate()
             .lookup({from: 'products', localField: 'productId', foreignField: '_id', as: 'product' })
             .lookup({from: 'users', localField: 'userId', foreignField: '_id', as: 'user' })
        
                 for(let i in reviews){
                    reviews[i].product = reviews[i].product[0]
                    reviews[i].user = reviews[i].user[0]
                 } 
                     
                 res.send(reviews)
        }  catch(error) {
            errormessage(next,error)
                 }
      
    }
    destroy = async (req, res, next) => {
        try {
            const {id} = req.params
    
            const customer = await Review.findById(id)
    
            if(customer) {
                await Review.findByIdAndDelete(id)
    
                res.send({
                  message: 'Brand deleted.'
                })
            } else {
               notFoundError(next, 'Brand')
            }
          }catch(error) {
           errormessage(next, error)
          } 
    }

}

module.exports = new ReviewsController
