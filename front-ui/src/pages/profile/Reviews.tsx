import { DataTable, Loading } from "@/components"
import http from "@/http"
import { dtFormat } from "@/library/functions"
import type {  ReviewData } from "@/library/interfaces"
import { useEffect, useState } from "react"


export const Reviews: React.FC =() => {
     const [reviews, setReviews] = useState<ReviewData[]>([])
    const [loading, setLoading] = useState<boolean>(true)

    useEffect(() => {
        setLoading(true)
        http.get('/profile/reviews')
            .then(({ data }) => setReviews(data))
            .catch(() => { }) 
            .finally(() => setLoading(false))  
    }, [])

    return  loading ? <Loading /> : <>
          <DataTable searchable={['Name']} data={reviews?.map(review => {
                            return {
                                 
                                'Rating' : review.rating,
                                'Comment' : review.comment,
                                'Created At': dtFormat(review.createdAt),
                                'Updated At': dtFormat(review.updatedAt)
                                

                            }
                        })}/>
                        </>
}