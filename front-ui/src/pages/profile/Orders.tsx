import { DataTable, Loading } from "@/components"
import http from "@/http"
import { dtFormat } from "@/library/functions"
import type {  OrderData } from "@/library/interfaces"
import { useEffect, useState } from "react"


export const Orders: React.FC =() => {
     const [books, setBooks] = useState<OrderData[]>([])
    const [loading, setLoading] = useState<boolean>(true)

    useEffect(() => {
        setLoading(true)
        http.get('/profile/orders')
            .then(({ data }) => setBooks(data))
            .catch(() => { }) 
            .finally(() => setLoading(false))  
    }, [])

    return  loading ? <Loading /> : <>
          <DataTable searchable={['Name']} data={books?.map(book => {
                            return {
                                'Details':<ul>
                                    {book.details.map(detail => <li key={detail._id}>
                                        {detail.qty} x {detail.product.name} @ {detail.price} = {detail.total}
                                    </li>)}
                                </ul>,
                                'Status':book.status,
                                // 'User' : book.user.name,
                                'Created At': dtFormat(book.createdAt),
                                'Updated At': dtFormat(book.updatedAt),
                                

                            }
                        })}/>
                        </>
}